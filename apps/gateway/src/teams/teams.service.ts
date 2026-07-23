import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { TeamsActivity, TeamsReplyDto } from './dto/teams.dto';

/**
 * TEMPORARY: hand-written HTTP calls (mirrors ChatService's style).
 *
 * Two hops: (1) ai-core for the reply text, (2) the Bot Connector to deliver
 * that text back into Teams. The ai-core call will eventually be replaced by
 * the generated client from `packages/shared-proto`. The Connector call is the
 * lightweight alternative to pulling in the full `botbuilder` SDK.
 */
@Injectable()
export class TeamsService {
  private readonly logger = new Logger(TeamsService.name);
  private readonly aiCoreUrl = process.env.AI_CORE_URL ?? 'http://ai-core:8000';
  private readonly appId = process.env.MICROSOFT_APP_ID ?? '';
  private readonly appPassword = process.env.MICROSOFT_APP_PASSWORD ?? '';
  // Set for a single-tenant Azure Bot; leave blank for a multi-tenant bot.
  private readonly appTenantId = process.env.MICROSOFT_APP_TENANT_ID ?? '';

  // Cached in memory until shortly before expiry.
  private cachedToken?: { token: string; expiresAt: number };

  // Single-tenant bots must mint the token at their own tenant's endpoint;
  // multi-tenant bots use the shared botframework.com endpoint.
  private get tokenUrl(): string {
    return this.appTenantId
      ? `https://login.microsoftonline.com/${this.appTenantId}/oauth2/v2.0/token`
      : 'https://login.microsoftonline.com/botframework.com/oauth2/v2.0/token';
  }

  async handleActivity(activity: TeamsActivity): Promise<TeamsReplyDto> {
    // Teams also sends non-message activities (conversationUpdate, typing, ...).
    // Ack those without bothering ai-core.
    if (activity?.type !== 'message' || !activity.text) {
      return { type: 'message', text: '' };
    }

    const conversationId = activity.conversation?.id;
    const userId = activity.from?.id;
    if (!conversationId || !userId) {
      throw new BadRequestException('Activity missing conversation.id or from.id');
    }

    const reply = await this.askAiCore(activity.text, conversationId, userId, activity.channelId);

    // Dev/local fallback: without app credentials or a real Connector serviceUrl
    // (e.g. curl tests), there is nowhere to deliver a proactive reply — return it
    // inline so local verification still works.
    if (!this.appId || !activity.serviceUrl) {
      this.logger.warn('Connector delivery skipped (no MICROSOFT_APP_ID or serviceUrl); replying inline.');
      return { type: 'message', text: reply };
    }

    // Real Teams path: deliver via the Bot Connector, return an empty 200 to Azure.
    await this.sendReply(activity.serviceUrl, conversationId, activity.id, reply);
    return { type: 'message', text: '' };
  }

  private async askAiCore(
    message: string,
    conversationId: string,
    userId: string,
    channelId?: string,
  ): Promise<string> {
    try {
      const res = await fetch(`${this.aiCoreUrl}/v1/teams`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          message,
          conversation_id: conversationId,
          user_id: userId,
          channel: channelId ?? 'msteams',
        }),
      });

      if (!res.ok) {
        const body = await res.text();
        this.logger.error(`ai-core ${res.status}: ${body}`);
        throw new InternalServerErrorException('ai-core rejected the request');
      }

      const data = (await res.json()) as { reply: string };
      return data.reply;
    } catch (err) {
      if (err instanceof InternalServerErrorException) throw err;
      this.logger.error(`ai-core unreachable: ${(err as Error).message}`);
      throw new InternalServerErrorException('ai-core unreachable');
    }
  }

  /** Fetch (and cache) an app-only token for the Bot Connector. */
  private async getConnectorToken(): Promise<string> {
    const now = Date.now();
    if (this.cachedToken && this.cachedToken.expiresAt > now) {
      return this.cachedToken.token;
    }

    const form = new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: this.appId,
      client_secret: this.appPassword,
      scope: 'https://api.botframework.com/.default',
    });

    let res: Response;
    try {
      res = await fetch(this.tokenUrl, {
        method: 'POST',
        headers: { 'content-type': 'application/x-www-form-urlencoded' },
        body: form.toString(),
      });
    } catch (err) {
      this.logger.error(`token endpoint unreachable: ${(err as Error).message}`);
      throw new InternalServerErrorException('teams token endpoint unreachable');
    }

    if (!res.ok) {
      const body = await res.text();
      this.logger.error(`token ${res.status}: ${body}`);
      throw new InternalServerErrorException('teams token request failed');
    }

    const data = (await res.json()) as { access_token: string; expires_in: number };
    // Refresh 60s early to avoid using a token that expires mid-request.
    this.cachedToken = {
      token: data.access_token,
      expiresAt: now + (data.expires_in - 60) * 1000,
    };
    return data.access_token;
  }

  /** POST the reply Activity back to the Bot Connector (reply-to-activity). */
  private async sendReply(
    serviceUrl: string,
    conversationId: string,
    activityId: string | undefined,
    text: string,
  ): Promise<void> {
    const token = await this.getConnectorToken();
    const base = serviceUrl.replace(/\/$/, '');
    // With an activity id we reply-to-activity; without, we post a new message.
    const url = activityId
      ? `${base}/v3/conversations/${encodeURIComponent(conversationId)}/activities/${encodeURIComponent(activityId)}`
      : `${base}/v3/conversations/${encodeURIComponent(conversationId)}/activities`;

    let res: Response;
    try {
      res = await fetch(url, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ type: 'message', text }),
      });
    } catch (err) {
      this.logger.error(`connector unreachable: ${(err as Error).message}`);
      throw new InternalServerErrorException('teams connector unreachable');
    }

    if (!res.ok) {
      const body = await res.text();
      this.logger.error(`connector ${res.status}: ${body}`);
      throw new InternalServerErrorException('teams connector rejected the reply');
    }
  }
}
