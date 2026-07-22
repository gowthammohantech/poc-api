import { Body, Controller, Post } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiOkResponse } from '@nestjs/swagger';
import { ChatService } from './chat.service';
import { ChatRequestDto, ChatResponseDto } from './dto/chat.dto';

@ApiTags('chat')
@Controller('v1/chat')
export class ChatController {
  constructor(private readonly chat: ChatService) {}

  @Post()
  @ApiOperation({ summary: 'Send a message. Gateway forwards to ai-core.' })
  @ApiOkResponse({ type: ChatResponseDto })
  async send(@Body() dto: ChatRequestDto): Promise<ChatResponseDto> {
    return this.chat.chat(dto);
  }
}
