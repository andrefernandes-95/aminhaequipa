import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Put,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags } from '@nestjs/swagger';
import { TeamRole as TeamRoleEnum } from 'generated/prisma/enums';
import { JwtGuard } from 'src/common/auth/jwt.guard';
import { FileUploadService } from 'src/modules/file-upload/file-upload.service';
import { TeamRole } from 'src/modules/team/decorators/team-role.decorator';
import { TeamRoleGuard } from 'src/modules/team/guards/team-role.guard';
import { UpdateTeamBrandingDto } from 'src/modules/team/modules/team-branding/team-branding.dto';
import { TeamBrandingService } from 'src/modules/team/modules/team-branding/team-branding.service';

@ApiTags('Team Branding')
@Controller('teams/:teamId/branding')
export class TeamBrandingController {
  constructor(
    private readonly fileUploadService: FileUploadService,
    private readonly teamBrandingService: TeamBrandingService,
  ) {}

  @Get()
  getBranding(@Param('subdomain') subdomain: string) {
    return this.teamBrandingService.getByTeamSubdomain(subdomain);
  }

  @UseGuards(JwtGuard, TeamRoleGuard)
  @Put()
  @TeamRole(TeamRoleEnum.OWNER, TeamRoleEnum.ADMIN)
  @UseInterceptors(
    FileInterceptor(
      'heroImage',
      new FileUploadService().getMulterOptions('teams'),
    ),
  )
  updateBranding(
    @Param('teamId') teamId: string,
    @Body() dto: UpdateTeamBrandingDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    let heroImageUrl: string | undefined;

    if (file) {
      heroImageUrl = this.fileUploadService.getFileUrl('teams/', file.filename);
      heroImageUrl = `http://localhost:5005${heroImageUrl}`;
    }
    return this.teamBrandingService.update(Number(teamId), {
      ...dto,
      heroImageUrl,
    });
  }
}
