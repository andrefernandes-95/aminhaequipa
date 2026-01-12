import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { CreatePublicationDto } from 'src/modules/publications/publications.dto';

@Injectable()
export class PublicationsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreatePublicationDto) {
    return this.prisma.publication.create({
      data: {
        title: dto.title,
        slug: dto.slug,
        body: dto.body,
        type: dto.type,
        categoryId: dto.categoryId,
        teamId: dto.teamId,
        parentId: dto.parentId,
        published: Boolean(dto.published),
        publishedAt: dto.published ? new Date() : null,
      },
    });
  }

  async findBySlug(slug: string) {
    return this.prisma.publication.findFirst({
      where: { slug, published: true },
      include: { category: true, children: true },
    });
  }

  async findByTeam(teamId: number) {
    return this.prisma.publication.findMany({
      where: { teamId, published: true },
      orderBy: { createdAt: 'desc' },
    });
  }
}
