import { Module } from '@nestjs/common';
import { PagesController } from 'src/modules/pages/pages.controller';
import { PagesService } from 'src/modules/pages/pages.service';

@Module({
  controllers: [PagesController],
  providers: [PagesService],
})
export class PagesModule {}
