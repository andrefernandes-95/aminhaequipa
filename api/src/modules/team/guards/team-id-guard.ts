import {
  CanActivate,
  ExecutionContext,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';

@Injectable()
export class TeamIdGuard implements CanActivate {
  constructor(private prisma: PrismaService) {}

  async canActivate(ctx: ExecutionContext): Promise<boolean> {
    const req = ctx.switchToHttp().getRequest();

    // Extract team slug from header
    const teamSlug = req.headers['x-team-slug'] as string;
    if (!teamSlug) throw new NotFoundException('Team slug header not provided');

    const team = await this.prisma.team.findUnique({
      where: { subdomain: teamSlug },
    });
    if (!team)
      throw new NotFoundException(`Team not found for slug ${teamSlug}`);

    req.params.teamId = team.id; // attach for controller
    return true;
  }
}
