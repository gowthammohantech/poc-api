import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOkResponse } from '@nestjs/swagger';

@ApiTags('health')
@Controller('v1/health')
export class HealthController {
  @Get()
  @ApiOkResponse({
    description: 'Service is up.',
    schema: {
      example: { status: 'ok', service: 'gateway' },
    },
  })
  check() {
    return { status: 'ok', service: 'gateway' };
  }
}
