import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { ChatRequestDto, ChatResponseDto } from './dto/chat.dto';

/**
 * TEMPORARY: hand-written HTTP call to ai-core.
 *
 * This will be replaced by the generated client from `packages/shared-proto`
 * once ai-core's OpenAPI emit is wired into the build. Do not add more
 * endpoints here — regenerate the client instead.
 */
@Injectable()
export class ChatService {
  private readonly logger = new Logger(ChatService.name);
  private readonly aiCoreUrl = process.env.AI_CORE_URL ?? 'http://ai-core:8000';

  async chat(dto: ChatRequestDto): Promise<ChatResponseDto> {
    try {
      const res = await fetch(`${this.aiCoreUrl}/v1/chat`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ message: dto.message }),
      });

      if (!res.ok) {
        const body = await res.text();
        this.logger.error(`ai-core ${res.status}: ${body}`);
        throw new InternalServerErrorException('ai-core rejected the request');
      }

      const data = (await res.json()) as { reply: string };
      return { reply: data.reply, source: 'ai-core' };
    } catch (err) {
      if (err instanceof InternalServerErrorException) throw err;
      this.logger.error(`ai-core unreachable: ${(err as Error).message}`);
      throw new InternalServerErrorException('ai-core unreachable');
    }
  }
}
