import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { CreatePostDto, UpdatePostDto } from 'src/modules/posts/posts.dto';

@Injectable()
export class PostsService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreatePostDto, teamId: number) {
    return this.prisma.post.create({
      data: {
        ...dto,
        teamId,
        publishedAt: dto.published ? new Date() : null,
      },
    });
  }

  findBySlug(slug: string) {
    return this.prisma.post.findFirst({
      where: { slug, published: true },
      include: { postCategory: true },
    });
  }

  findById(id: number, teamId: number) {
    return this.prisma.post.findFirst({
      where: { id, teamId },
      include: { postCategory: true },
    });
  }

  findByTeam(teamId: number) {
    return this.prisma.post.findMany({
      where: { teamId },
      include: { postCategory: true },
    });
  }

  findByCategory(categorySlug: string) {
    return this.prisma.post.findMany({
      where: { postCategory: { slug: categorySlug }, published: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  update(id: number, dto: UpdatePostDto, teamId: number) {
    return this.prisma.post.update({
      where: { id, teamId },
      data: dto,
    });
  }

  remove(id: number) {
    return this.prisma.post.delete({ where: { id } });
  }
}
