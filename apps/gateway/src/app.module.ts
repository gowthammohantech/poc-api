import { Module } from '@nestjs/common';
import { HealthModule } from './health/health.module';
import { ChatModule } from './chat/chat.module';
import { TeamsModule } from './teams/teams.module';

@Module({
  imports: [HealthModule, ChatModule, TeamsModule],
})
export class AppModule {}
