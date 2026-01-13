import { Injectable } from '@nestjs/common';
import { CreatePageDto, UpdatePageDto } from 'src/modules/pages/pages.dto';
import { PrismaService } from 'src/modules/prisma/prisma.service';

@Injectable()
export class PagesService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreatePageDto) {
    return this.prisma.page.create({ data: dto });
  }

  findBySlug(slug: string) {
    return this.prisma.page.findFirst({
      where: { slug, published: true },
      include: {
        category: true,
        children: { where: { published: true } },
      },
    });
  }

  findTree(teamId: number) {
    return this.prisma.page.findMany({
      where: { teamId, parentId: null, published: true },
      include: {
        children: { where: { published: true }, include: { children: true } },
      },
      orderBy: { createdAt: 'asc' },
    });
  }

  update(id: number, dto: UpdatePageDto) {
    return this.prisma.page.update({ where: { id }, data: dto });
  }

  remove(id: number) {
    return this.prisma.page.delete({ where: { id } });
  }
}
