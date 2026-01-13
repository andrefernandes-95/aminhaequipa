import {
  Controller,
  Get,
  Post,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AppConstants } from 'src/common/constants/app.constants';
import { FileUploadService } from 'src/modules/file-upload/file-upload.service';
import { getMulterOptions } from 'src/modules/file-upload/file-upload.utils';
import { TeamIdGuard } from 'src/modules/team/guards/team-id-guard';

@Controller('uploads')
export class FileUploadController {
  constructor(private readonly fileUploadService: FileUploadService) {}

  @UseGuards(TeamIdGuard)
  @Post()
  uploadTeamImage(@Req() req: any, @UploadedFile() file: Express.Multer.File) {
    return this.fileUploadService.createFromUpload(req);
  }

  @UseGuards(TeamIdGuard)
  @Get()
  list(@Req() req: any) {
    return this.fileUploadService.listByTeam(req.params.teamId);
  }
}
