import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { type Response, type Request } from 'express';
import { TeamRole } from 'generated/prisma/enums';
import { AuthService } from 'src/common/auth/auth.service';
import { CurrentUser } from 'src/common/auth/decorators/current-user.decorator';
import { LoginDto } from 'src/common/auth/dtos/auth.dto';
import { JwtGuard } from 'src/common/auth/jwt.guard';
import { UserService } from 'src/modules/user/user.service';

@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private userService: UserService,
  ) {}

  @UseGuards(JwtGuard)
  @Get('me')
  me(@CurrentUser() user: { userId: number }) {
    return this.userService.findById(user.userId);
  }

  @Post('login')
  async login(@Body() dto: LoginDto) {
    const { accessToken, refreshToken, user } = await this.authService.login(
      dto.email,
      dto.password,
    );
    return {
      accessToken,
      refreshToken,
      user,
    };
  }

  @Post('refresh')
  async refresh(@Body('refreshToken') refreshToken: string) {
    if (!refreshToken) {
      throw new UnauthorizedException('No refresh token found');
    }

    const { accessToken, refreshToken: newRefreshToken } =
      await this.authService.refresh(refreshToken);

    return { accessToken, refreshToken: newRefreshToken };
  }
  @Post('logout')
  async logout(@Body('refreshToken') refreshToken: string) {
    await this.authService.logout(refreshToken);
    return { success: true };
  }

  @Get('can-access-backoffice/:subdomain')
  async canAccess(
    @Param('subdomain') subdomain: string,
    @Param() params: any,
    @Param() body: any,
    @Param('user') user: any,
  ) {
    // user is injected by JwtGuard
    const userId = (body || params || user)?.userId; // depending on your JwtGuard setup

    return this.authService.canAccessBackoffice(userId, subdomain);
  }
}
