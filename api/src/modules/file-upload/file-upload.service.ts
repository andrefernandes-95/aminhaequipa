import { Injectable, NotFoundException } from '@nestjs/common';
import multer from 'multer';
import { AppConstants } from 'src/common/constants/app.constants';
import { getMulterOptions } from 'src/modules/file-upload/file-upload.utils';
import { PrismaService } from 'src/modules/prisma/prisma.service';

@Injectable()
export class FileUploadService {
  constructor(private prismaService: PrismaService) {}

  async createFromUpload(req: any) {
    // Save to DB
    const team = await this.prismaService.team.findFirst({
      where: { id: req.params.teamId },
    });

    if (!team) {
      throw new NotFoundException('Could not find team');
    }

    const multerInstance = multer(getMulterOptions(team.subdomain));

    return new Promise((resolve, reject) => {
      // eslint-disable-next-line @typescript-eslint/no-misused-promises
      multerInstance.single('file')(req, {} as any, async (err) => {
        // eslint-disable-next-line @typescript-eslint/prefer-promise-reject-errors
        if (err) return reject(err);

        // req.file now has the uploaded file
        const file = req.file;
        if (!file) return reject(new Error('No file uploaded'));

        // Save to DB
        const uploaded = await this.prismaService.uploads.create({
          data: {
            teamId: Number(req.params.teamId),
            filename: file.filename as string,
            url:
              AppConstants.API_URL +
              `/uploads/${team.subdomain}/${file.filename}`,
            mimeType: file.mimetype as string,
            size: file.size as number,
          },
        });

        resolve(uploaded);
      });
    });
  }

  listByTeam(teamId: number) {
    return this.prismaService.uploads.findMany({
      where: { teamId },
      orderBy: { createdAt: 'desc' },
    });
  }

  getFileUrl(subfolder: string, filename: string) {
    return `/uploads/${subfolder}${filename}`;
  }
}
