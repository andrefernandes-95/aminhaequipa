import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { UpdateTeamBrandingDto } from 'src/modules/team/modules/team-branding/team-branding.dto';

@Injectable()
export class TeamBrandingService {
  constructor(private readonly prisma: PrismaService) {}

  async getByTeamSubdomain(subdomain: string) {
    const team = await this.prisma.team.findUnique({
      where: { subdomain },
      include: { branding: true },
    });

    if (!team) {
      throw new NotFoundException('Team not found');
    }

    return team.branding;
  }

  update(teamId: number, dto: UpdateTeamBrandingDto) {
    return this.prisma.teamBranding.upsert({
      where: { teamId },
      update: dto,
      create: {
        teamId,
        ...dto,
      },
    });
  }
}
