import {
  CanActivate,
  ExecutionContext,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';

@Injectable()
export class TeamGuard implements CanActivate {
  constructor(private prisma: PrismaService) {}

  async canActivate(context: ExecutionContext) {
    const req = context.switchToHttp().getRequest();

    const subdomain = (req as { subdomain: string }).subdomain;

    if (!subdomain) throw new NotFoundException();

    const team = await this.prisma.team.findUnique({ where: { subdomain } });

    if (!team) throw new NotFoundException('Team not found');

    return true;
  }
}
