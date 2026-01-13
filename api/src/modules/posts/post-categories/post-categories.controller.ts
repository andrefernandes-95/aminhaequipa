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
import {
  CreatePostCategoryDto,
  UpdatePostCategoryDto,
} from 'src/modules/posts/post-categories/post-categories.dto';
import { PostCategoriesService } from 'src/modules/posts/post-categories/post-categories.service';
import { TeamRoleDecorator } from 'src/modules/team/decorators/team-role.decorator';
import { TeamIdGuard } from 'src/modules/team/guards/team-id-guard';
import { TeamRoleGuard } from 'src/modules/team/guards/team-role.guard';

@Controller('post-categories')
export class PostCategoriesController {
  constructor(private postCategoriesService: PostCategoriesService) {}

  @UseGuards(JwtGuard, TeamIdGuard, TeamRoleGuard)
  @TeamRoleDecorator(TeamRole.OWNER, TeamRole.ADMIN)
  @Post()
  create(@Req() req: any, @Body() dto: CreatePostCategoryDto) {
    return this.postCategoriesService.create(req.params.teamId, dto);
  }

  @UseGuards(TeamIdGuard)
  @Get('id/:id')
  findByTeam(@Req() req: any, @Param('id', ParseIntPipe) id: number) {
    return this.postCategoriesService.findByTeam(req.params.teamId, id);
  }

  @UseGuards(TeamIdGuard)
  @Get()
  findAllByTeam(@Req() req: any) {
    return this.postCategoriesService.findAllByTeam(req.params.teamId);
  }

  @UseGuards(JwtGuard, TeamIdGuard, TeamRoleGuard)
  @TeamRoleDecorator(TeamRole.OWNER, TeamRole.ADMIN)
  @Patch('id/:id')
  update(
    @Req() req: any,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePostCategoryDto,
  ) {
    return this.postCategoriesService.update(req.params.teamId, id, dto);
  }

  @UseGuards(JwtGuard, TeamIdGuard, TeamRoleGuard)
  @TeamRoleDecorator(TeamRole.OWNER, TeamRole.ADMIN)
  @Delete('id/:id')
  remove(@Req() req: any, @Param('id', ParseIntPipe) id: number) {
    return this.postCategoriesService.remove(req.params.teamId, id);
  }
}
