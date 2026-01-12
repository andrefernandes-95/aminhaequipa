import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { CreatePublicationDto } from 'src/modules/publications/publications.dto';
import { PublicationsService } from 'src/modules/publications/publications.service';

@Controller('publications')
export class PublicationsController {
  constructor(private readonly publicationService: PublicationsService) {}

  @Post()
  create(@Body() dto: CreatePublicationDto) {
    return this.publicationService.create(dto);
  }

  @Get(':slug')
  findBySlug(@Param('slug') slug: string) {
    return this.publicationService.findBySlug(slug);
  }

  @Get('team/:teamId')
  findByTeam(@Param('teamId', ParseIntPipe) teamId: number) {
    return this.publicationService.findByTeam(teamId);
  }
}
