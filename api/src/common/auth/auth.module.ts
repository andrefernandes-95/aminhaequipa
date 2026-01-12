import { Module } from '@nestjs/common';
import { AuthController } from 'src/common/auth/auth.controller';
import { AuthService } from 'src/common/auth/auth.service';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { UserModule } from 'src/modules/user/user.module';

@Module({
  imports: [PrismaModule, UserModule],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
