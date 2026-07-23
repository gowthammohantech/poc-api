import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * Runtime shape of the subset of a Bot Framework `Activity` we consume.
 *
 * This is a plain interface (not a class) on purpose: the app's global
 * ValidationPipe runs `forbidNonWhitelisted: true`, which would reject a real
 * Teams Activity (it carries many extra fields — serviceUrl, timestamp,
 * recipient, ...). The global pipe skips native/interface-typed bodies, so the
 * controller types `@Body()` as this interface and TeamsService validates the
 * fields we actually need by hand.
 */
export interface TeamsActivity {
  type: string;
  text?: string;
  from?: { id?: string };
  conversation?: { id?: string };
  channelId?: string;
  /** Bot Connector base URL to POST the reply back to. */
  serviceUrl?: string;
  /** Inbound activity id, used as the replyToId when replying. */
  id?: string;
}

/** Documentation-only model for Swagger (`@ApiBody`). Not used at runtime. */
export class TeamsActivityDto {
  @ApiProperty({ example: 'message', description: 'Activity type, e.g. "message".' })
  type!: string;

  @ApiPropertyOptional({ example: 'hello', description: 'User message text.' })
  text?: string;

  @ApiProperty({ example: { id: 'user-abc' }, description: 'Sender account.' })
  from!: { id: string };

  @ApiProperty({ example: { id: 'conv-123' }, description: 'Conversation reference.' })
  conversation!: { id: string };

  @ApiPropertyOptional({ example: 'msteams', description: 'Originating channel.' })
  channelId?: string;

  @ApiPropertyOptional({
    example: 'https://smba.trafficmanager.net/emea/',
    description: 'Bot Connector base URL to post the reply back to.',
  })
  serviceUrl?: string;

  @ApiPropertyOptional({ example: '1699999999999', description: 'Inbound activity id (replyToId).' })
  id?: string;
}

export class TeamsReplyDto {
  @ApiProperty({ example: 'message' })
  type!: string;

  @ApiProperty({ example: 'echo: hello' })
  text!: string;
}
