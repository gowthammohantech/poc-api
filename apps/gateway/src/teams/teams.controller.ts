import { Body, Controller, Post } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiOkResponse, ApiBody } from '@nestjs/swagger';
import { TeamsService } from './teams.service';
import { TeamsActivity, TeamsActivityDto, TeamsReplyDto } from './dto/teams.dto';

@ApiTags('teams')
@Controller('v1/teams')
export class TeamsController {
  constructor(private readonly teams: TeamsService) {}

  @Post('messages')
  @ApiOperation({
    summary: 'Microsoft Teams webhook. Receives a Bot Framework Activity, forwards to ai-core.',
  })
  @ApiBody({ type: TeamsActivityDto })
  @ApiOkResponse({ type: TeamsReplyDto })
  async messages(
    // Typed as an interface (not a validated class) so the global ValidationPipe
    // does not reject Teams' many extra Activity fields. TeamsService validates
    // the fields we actually consume.
    // TODO: validate Bot Framework bearer token before trusting this payload in production.
    @Body() activity: TeamsActivity,
  ): Promise<TeamsReplyDto> {
    return this.teams.handleActivity(activity);
  }
}
