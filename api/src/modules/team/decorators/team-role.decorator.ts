import { SetMetadata } from '@nestjs/common';
import { TeamRole as TeamRoleEnum } from 'generated/prisma/enums';

export const TEAM_ROLE_KEY = `team_role`;
export const TeamRoleDecorator = (...roles: TeamRoleEnum[]) =>
  SetMetadata(TEAM_ROLE_KEY, roles);
