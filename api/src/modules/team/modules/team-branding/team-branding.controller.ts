import { Body, Controller, Get, Param, Put, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { TeamRole } from 'generated/prisma/enums';
import { JwtGuard } from 'src/common/auth/jwt.guard';
import { TeamRoleDecorator } from 'src/modules/team/decorators/team-role.decorator';
import { TeamRoleGuard } from 'src/modules/team/guards/team-role.guard';
import { UpdateTeamBrandingDto } from 'src/modules/team/modules/team-branding/team-branding.dto';
import { TeamBrandingService } from 'src/modules/team/modules/team-branding/team-branding.service';

@ApiTags('Team Branding')
@Controller('teams/:teamId/branding')
export class TeamBrandingController {
  constructor(private readonly teamBrandingService: TeamBrandingService) {}

  @Get()
  getBranding(@Param('subdomain') subdomain: string) {
    return this.teamBrandingService.getByTeamSubdomain(subdomain);
  }

  @UseGuards(JwtGuard, TeamRoleGuard)
  @Put()
  @TeamRoleDecorator(TeamRole.OWNER, TeamRole.ADMIN)
  updateBranding(
    @Param('teamId') teamId: string,
    @Body() dto: UpdateTeamBrandingDto,
  ) {
    console.log('dto:', dto);
    return this.teamBrandingService.update(Number(teamId), dto);
  }
}
