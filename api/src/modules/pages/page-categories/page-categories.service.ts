import { Injectable } from '@nestjs/common';
import {
  CreatePageCategoryDto,
  UpdatePageCategoryDto,
} from 'src/modules/pages/page-categories/page-categories.dto';
import { PrismaService } from 'src/modules/prisma/prisma.service';

@Injectable()
export class PageCategoriesService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreatePageCategoryDto) {
    return this.prisma.pageCategory.create({ data: dto });
  }

  findByTeam(teamId?: number) {
    return this.prisma.pageCategory.findMany({
      where: { teamId },
      orderBy: { name: 'asc' },
    });
  }

  update(id: number, dto: UpdatePageCategoryDto) {
    return this.prisma.pageCategory.update({ where: { id }, data: dto });
  }

  remove(id: number) {
    return this.prisma.pageCategory.delete({ where: { id } });
  }
}
