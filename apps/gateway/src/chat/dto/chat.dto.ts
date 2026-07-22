import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, MaxLength } from 'class-validator';

export class ChatRequestDto {
  @ApiProperty({ example: 'hello', description: 'User message to send to the bot.' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(4000)
  message!: string;
}

export class ChatResponseDto {
  @ApiProperty({ example: 'echo: hello' })
  reply!: string;

  @ApiProperty({ example: 'ai-core' })
  source!: string;
}
