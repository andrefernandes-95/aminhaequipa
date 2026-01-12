import { ConflictException, Injectable } from '@nestjs/common';
import { CreateTeamDto } from 'src/modules/team/dto/create-team.dto';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { TeamRole } from 'generated/prisma/enums';

@Injectable()
export class TeamService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateTeamDto, userId: number) {
    const exists = await this.prisma.team.findUnique({
      where: { subdomain: dto.subdomain },
    });

    if (exists) {
      throw new ConflictException('Subdomain already in use');
    }

    return this.prisma.team.create({
      data: {
        name: dto.name,
        subdomain: dto.subdomain,
        memberships: {
          create: {
            userId,
            role: TeamRole.OWNER,
          },
        },
      },
      include: {
        memberships: true,
      },
    });
  }

  findAll() {
    return this.prisma.team.findMany();
  }

  findBySubdomain(subdomain: string) {
    return this.prisma.team.findUnique({
      where: { subdomain },
      include: { memberships: true, branding: true },
    });
  }
}
