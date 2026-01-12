import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { FileUploadService } from 'src/modules/file-upload/file-upload.service';

@Controller('uploads')
export class FileUploadController {
  constructor(private readonly fileUploadService: FileUploadService) {}

  @Post('team-image')
  @UseInterceptors(
    FileInterceptor('file', new FileUploadService().getMulterOptions('teams')),
  )
  uploadTeamImage(@UploadedFile() file: Express.Multer.File) {
    return {
      url: `/uploads/teams/${file.filename}`,
    };
  }
}
