import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { UserModule } from 'src/modules/user/user.module';
import { TeamModule } from 'src/modules/team/team.module';
import { EmailVerificationModule } from 'src/modules/email-verification/email-verification.module';
import { EmailModule } from 'src/modules/email/email.module';
import { AuthModule } from 'src/common/auth/auth.module';
import { TeamBrandingModule } from 'src/modules/team/modules/team-branding/team-branding.module';
import { PageCategoriesModule } from 'src/modules/pages/page-categories/page-categories.module';
import { PagesModule } from 'src/modules/pages/pages.module';
import { PostCategoriesModule } from 'src/modules/posts/post-categories/post-categories.module';
import { PostsModule } from 'src/modules/posts/posts.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    AuthModule,
    PrismaModule,
    EmailModule,
    UserModule,
    TeamBrandingModule,
    TeamModule,
    EmailVerificationModule,
    PageCategoriesModule,
    PagesModule,
    PostCategoriesModule,
    PostsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
