import { Injectable } from '@nestjs/common';
import { existsSync, mkdirSync } from 'fs';
import { extname, join } from 'path';
import { diskStorage } from 'multer';

@Injectable()
export class FileUploadService {
  private uploadDirectory = join(__dirname, '../../../uploads');

  constructor() {
    //Ensure /uploads exists
    if (!existsSync(this.uploadDirectory)) {
      mkdirSync(this.uploadDirectory, { recursive: true });
    }
  }

  getMulterOptions(subfolder: string) {
    const folder = join(this.uploadDirectory, subfolder);
    if (!existsSync(folder)) {
      mkdirSync(folder, { recursive: true });
    }

    return {
      storage: diskStorage({
        destination: folder,
        filename: (req, file, cb) => {
          const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
          const fileExt = extname(file.originalname);
          cb(null, `${uniqueSuffix}${fileExt}`);
        },
      }),
      fileFilter: (req, file, cb) => {
        if (!file.mimetype.match(/\/(jpg|jpeg|png|gif)$/)) {
          return cb(new Error('Only image files are allowed!'), false);
        }
        cb(null, true);
      },
      limits: { fileSize: 5 * 1024 * 1024 }, // 5Mb
    };
  }

  getFileUrl(subfolder: string, filename: string) {
    return `/uploads/${subfolder}${filename}`;
  }
}
