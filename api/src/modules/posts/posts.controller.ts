import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { TeamRole } from 'generated/prisma/enums';
import { JwtGuard } from 'src/common/auth/jwt.guard';
import { CreatePostDto, UpdatePostDto } from 'src/modules/posts/posts.dto';
import { PostsService } from 'src/modules/posts/posts.service';
import { TeamRoleDecorator } from 'src/modules/team/decorators/team-role.decorator';
import { TeamIdGuard } from 'src/modules/team/guards/team-id-guard';
import { TeamRoleGuard } from 'src/modules/team/guards/team-role.guard';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @UseGuards(JwtGuard, TeamIdGuard, TeamRoleGuard)
  @TeamRoleDecorator(TeamRole.OWNER, TeamRole.ADMIN)
  @Post()
  create(@Req() req: any, @Body() dto: CreatePostDto) {
    return this.postsService.create(dto, req.params.teamId);
  }

  @Get(':slug')
  findBySlug(@Param('slug') slug: string) {
    return this.postsService.findBySlug(slug);
  }

  @UseGuards(TeamIdGuard)
  @Get()
  findByTeam(@Req() req: any) {
    return this.postsService.findByTeam(req.params.teamId);
  }

  @UseGuards(TeamIdGuard)
  @Get('id/:id')
  findById(@Req() req: any, @Param('id', ParseIntPipe) id: number) {
    return this.postsService.findById(id, req.params.teamId);
  }

  @Get(':categorySlug')
  findByCategory(@Param('categorySlug') categorySlug: string) {
    return this.postsService.findByCategory(categorySlug);
  }

  @UseGuards(JwtGuard, TeamIdGuard, TeamRoleGuard)
  @TeamRoleDecorator(TeamRole.OWNER, TeamRole.ADMIN)
  @Patch('id/:id')
  update(
    @Req() req: any,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePostDto,
  ) {
    return this.postsService.update(id, dto, req.params.teamId);
  }

  @UseGuards(JwtGuard, TeamRoleGuard)
  @TeamRoleDecorator(TeamRole.OWNER, TeamRole.ADMIN)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.postsService.remove(id);
  }
}
