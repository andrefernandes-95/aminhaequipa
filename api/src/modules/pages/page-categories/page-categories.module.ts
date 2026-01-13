import { Module } from '@nestjs/common';
import { PageCategoriesController } from 'src/modules/pages/page-categories/page-categories.controller';
import { PageCategoriesService } from 'src/modules/pages/page-categories/page-categories.service';

@Module({
  controllers: [PageCategoriesController],
  providers: [PageCategoriesService],
  exports: [PageCategoriesService],
})
export class PageCategoriesModule {}
