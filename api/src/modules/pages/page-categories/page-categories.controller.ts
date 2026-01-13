import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import {
  CreatePageCategoryDto,
  UpdatePageCategoryDto,
} from 'src/modules/pages/page-categories/page-categories.dto';
import { PageCategoriesService } from 'src/modules/pages/page-categories/page-categories.service';

@Controller('page-categories')
export class PageCategoriesController {
  constructor(private pageCategoriesService: PageCategoriesService) {}

  @Post()
  create(@Body() dto: CreatePageCategoryDto) {
    return this.pageCategoriesService.create(dto);
  }

  @Get('team/:teamId')
  findByTeam(@Param('teamId', ParseIntPipe) teamId: number) {
    return this.pageCategoriesService.findByTeam(teamId);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePageCategoryDto,
  ) {
    return this.pageCategoriesService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.pageCategoriesService.remove(id);
  }
}
