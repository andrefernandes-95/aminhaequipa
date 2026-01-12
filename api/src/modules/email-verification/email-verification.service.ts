import { MailerService } from '@nestjs-modules/mailer';
import { BadRequestException, Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { addHours } from 'date-fns';
import { PrismaService } from 'src/modules/prisma/prisma.service';

@Injectable()
export class EmailVerificationService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mailer: MailerService,
  ) {}

  async createVerification(userId: number) {
    const token = randomUUID();

    await this.prisma.emailVerification.create({
      data: {
        token,
        userId,
        expiresAt: addHours(new Date(), 24),
      },
    });

    return token;
  }

  async verifyEmail(token: string) {
    const verification = await this.prisma.emailVerification.findUnique({
      where: { token },
      include: { user: true },
    });

    if (!verification) {
      throw new BadRequestException('Invalid verification token');
    }

    if (verification.expiresAt < new Date()) {
      throw new BadRequestException('Verification token expired');
    }

    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: verification.userId },
        data: { emailVerified: true },
      }),
      this.prisma.emailVerification.delete({
        where: { id: verification.id },
      }),
    ]);

    return { success: true };
  }

  async sendVerificationEmail(email: string, token: string) {
    const link = `http://localhost:5173/verify-email?token=${token}`;

    await this.mailer.sendMail({
      to: email,
      subject: 'Verifica o teu email',
      html: `
      <h2>Bem-vindo à A Minha Equipa</h2>
      <p>Clica no link para verificar o teu email:</p>
      <a href="${link}">Verificar Email</a>
    `,
    });
  }
}
