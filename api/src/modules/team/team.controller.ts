import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { type User } from 'generated/prisma/client';
import { CurrentUser } from 'src/common/auth/decorators/current-user.decorator';
import { CreateTeamDto } from 'src/modules/team/dto/create-team.dto';
import { TeamService } from 'src/modules/team/team.service';

@ApiTags('Teams')
@Controller('teams')
export class TeamController {
  constructor(private readonly teamService: TeamService) {}

  @Post()
  create(@Body() dto: CreateTeamDto, @CurrentUser() currentUser: User) {
    return this.teamService.create(dto, currentUser.id);
  }

  @Get()
  findAll() {
    return this.teamService.findAll();
  }

  @Get(':subdomain')
  findOne(@Param('subdomain') subdomain: string) {
    return this.teamService.findBySubdomain(subdomain);
  }
}
