import { MailerModule } from '@nestjs-modules/mailer';
import { Module } from '@nestjs/common';

@Module({
  imports: [
    MailerModule.forRoot({
      transport: {
        host: 'localhost',
        port: 1025, // SMTP port
        secure: false,
      },
      defaults: {
        from: '"A Minha Equipa" <no-reply@aminhaequipa.com>',
      },
    }),
  ],
})
export class EmailModule {}
