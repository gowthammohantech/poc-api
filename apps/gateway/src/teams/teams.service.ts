import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { TeamsActivity, TeamsReplyDto } from './dto/teams.dto';

/**
 * TEMPORARY: hand-written HTTP call to ai-core (mirrors ChatService).
 *
 * This will be replaced by the generated client from `packages/shared-proto`
 * once ai-core's OpenAPI emit is wired into the build. Do not add more
 * endpoints here — regenerate the client instead.
 */
@Injectable()
export class TeamsService {
  private readonly logger = new Logger(TeamsService.name);
  private readonly aiCoreUrl = process.env.AI_CORE_URL ?? 'http://ai-core:8000';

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

    try {
      const res = await fetch(`${this.aiCoreUrl}/v1/teams`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          message: activity.text,
          conversation_id: conversationId,
          user_id: userId,
          channel: activity.channelId ?? 'msteams',
        }),
      });

      if (!res.ok) {
        const body = await res.text();
        this.logger.error(`ai-core ${res.status}: ${body}`);
        throw new InternalServerErrorException('ai-core rejected the request');
      }

      const data = (await res.json()) as { reply: string };
      return { type: 'message', text: data.reply };
    } catch (err) {
      if (err instanceof InternalServerErrorException) throw err;
      this.logger.error(`ai-core unreachable: ${(err as Error).message}`);
      throw new InternalServerErrorException('ai-core unreachable');
    }
  }
}
