import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import * as jwt from 'jsonwebtoken';
import * as bcrypt from 'bcrypt';
import { randomBytes } from 'crypto';
import { AppConstants } from 'src/common/constants/app.constants';
import { TeamRole } from 'generated/prisma/enums';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  private createAccessToken(userId: number) {
    return jwt.sign(
      {
        sub: userId,
      },
      AppConstants.JWT_SECRET,
      { expiresIn: '15m' },
    );
  }

  private async createRefreshToken(userId: number) {
    const token = randomBytes(64).toString('hex');
    await this.prisma.refreshToken.create({
      data: {
        token,
        userId,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    });

    return token;
  }

  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    if (!user.emailVerified) {
      throw new UnauthorizedException('Unverified user');
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const { password: userPassword, ...rest } = user;

    return {
      accessToken: this.createAccessToken(user.id),
      refreshToken: await this.createRefreshToken(user.id),
      user: rest,
    };
  }

  async refresh(refreshToken: string) {
    const stored = await this.prisma.refreshToken.findUnique({
      where: { token: refreshToken },
    });

    if (!stored || stored.revokedAt || stored.expiresAt < new Date()) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    // Rotation
    await this.prisma.refreshToken.update({
      where: { id: stored.id },
      data: { revokedAt: new Date() },
    });

    return {
      accessToken: this.createAccessToken(stored.userId),
      refreshToken: await this.createRefreshToken(stored.userId),
    };
  }

  async logout(refreshToken: string) {
    await this.prisma.refreshToken.updateMany({
      where: { token: refreshToken },
      data: { revokedAt: new Date() },
    });
  }

  async canAccessBackoffice(userId: number, subdomain: string) {
    if (!userId) {
      throw new UnauthorizedException();
    }

    const membership = await this.prisma.teamMember.findFirst({
      where: {
        team: { subdomain },
        userId,
        role: { in: [TeamRole.OWNER, TeamRole.ADMIN] },
      },
    });

    return { canAccess: !!membership };
  }
}
