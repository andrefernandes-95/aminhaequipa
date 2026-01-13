import { existsSync, mkdirSync } from 'fs';
import { extname, join } from 'path';
import { diskStorage } from 'multer';

export const UPLOAD_DIRECTORY = join(__dirname, '../../../../../uploads');

export const getMulterOptions = (subfolder: string) => {
  //Ensure /uploads exists
  if (!existsSync(UPLOAD_DIRECTORY)) {
    mkdirSync(UPLOAD_DIRECTORY, { recursive: true });
  }

  const folder = join(UPLOAD_DIRECTORY, subfolder);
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
};
