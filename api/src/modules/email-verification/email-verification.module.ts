import { Module } from '@nestjs/common';
import { EmailVerificationController } from 'src/modules/email-verification/email-verification.controller';
import { EmailVerificationService } from 'src/modules/email-verification/email-verification.service';
import { EmailModule } from 'src/modules/email/email.module';
import { PrismaModule } from 'src/modules/prisma/prisma.module';

@Module({
  imports: [PrismaModule, EmailModule],
  providers: [EmailVerificationService],
  controllers: [EmailVerificationController],
  exports: [EmailVerificationService],
})
export class EmailVerificationModule {}
