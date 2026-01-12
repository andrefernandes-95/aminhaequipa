import { Module } from '@nestjs/common';
import { EmailVerificationModule } from 'src/modules/email-verification/email-verification.module';
import { EmailModule } from 'src/modules/email/email.module';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { UserController } from 'src/modules/user/user.controller';
import { UserService } from 'src/modules/user/user.service';

@Module({
  imports: [PrismaModule, EmailModule, EmailVerificationModule],
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService],
})
export class UserModule {}
