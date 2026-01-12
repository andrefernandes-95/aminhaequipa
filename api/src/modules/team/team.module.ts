import { Module } from '@nestjs/common';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { TeamBrandingModule } from 'src/modules/team/modules/team-branding/team-branding.module';
import { TeamController } from 'src/modules/team/team.controller';
import { TeamService } from 'src/modules/team/team.service';

@Module({
  imports: [PrismaModule, TeamBrandingModule],
  controllers: [TeamController],
  providers: [TeamService],
})
export class TeamModule {}
