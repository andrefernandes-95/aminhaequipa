import { Module } from '@nestjs/common';
import { PostCategoriesController } from 'src/modules/posts/post-categories/post-categories.controller';
import { PostCategoriesService } from 'src/modules/posts/post-categories/post-categories.service';

@Module({
  controllers: [PostCategoriesController],
  providers: [PostCategoriesService],
  exports: [PostCategoriesService],
})
export class PostCategoriesModule {}
