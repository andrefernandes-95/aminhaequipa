import { Controller, Get, Query } from '@nestjs/common';
import { EmailVerificationService } from 'src/modules/email-verification/email-verification.service';

@Controller('email-verification')
export class EmailVerificationController {
  constructor(private readonly service: EmailVerificationService) {}

  @Get('verify')
  verify(@Query('token') token: string) {
    return this.service.verifyEmail(token);
  }
}
