import { Injectable } from '@nestjs/common';
import {
  CreatePostCategoryDto,
  UpdatePostCategoryDto,
} from 'src/modules/posts/post-categories/post-categories.dto';
import { PrismaService } from 'src/modules/prisma/prisma.service';

@Injectable()
export class PostCategoriesService {
  constructor(private prisma: PrismaService) {}

  create(teamId: number, dto: CreatePostCategoryDto) {
    return this.prisma.postCategory.create({
      data: {
        ...dto,
        teamId,
      },
    });
  }

  findByTeam(teamId: number, id: number) {
    return this.prisma.postCategory.findFirst({
      where: { teamId, id },
      orderBy: { name: 'asc' },
    });
  }

  findAllByTeam(teamId: number) {
    return this.prisma.postCategory.findMany({
      where: { teamId },
      orderBy: { name: 'asc' },
    });
  }

  update(teamId: number, id: number, dto: UpdatePostCategoryDto) {
    return this.prisma.postCategory.update({
      where: { teamId, id },
      data: dto,
    });
  }

  remove(teamId: number, id: number) {
    return this.prisma.postCategory.delete({ where: { teamId, id } });
  }
}
