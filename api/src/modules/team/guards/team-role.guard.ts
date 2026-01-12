import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { TeamRole } from 'generated/prisma/enums';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { TEAM_ROLE_KEY } from 'src/modules/team/decorators/team-role.decorator';

@Injectable()
export class TeamRoleGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredRoles = this.reflector.getAllAndOverride<TeamRole[]>(
      TEAM_ROLE_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const userId = request.user?.userId;
    const teamId = Number(request.params.teamId);
    console.log(request.user);
    if (!userId || !teamId) {
      throw new ForbiddenException('Missing user or team id');
    }

    const membership = await this.prisma.teamMember.findUnique({
      where: {
        userId_teamId: {
          userId,
          teamId,
        },
      },
    });

    if (!membership) {
      throw new ForbiddenException('You are not a member of this team');
    }

    if (!requiredRoles.includes(membership.role)) {
      throw new ForbiddenException('Insufficient team permissions');
    }

    return true;
  }
}
