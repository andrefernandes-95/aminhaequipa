import { Module } from '@nestjs/common';
import { FileUploadModule } from 'src/modules/file-upload/file-upload.module';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { TeamBrandingController } from 'src/modules/team/modules/team-branding/team-branding.controller';
import { TeamBrandingService } from 'src/modules/team/modules/team-branding/team-branding.service';

@Module({
  imports: [FileUploadModule],
  controllers: [TeamBrandingController],
  providers: [TeamBrandingService, PrismaService],
  exports: [TeamBrandingService],
})
export class TeamBrandingModule {}
