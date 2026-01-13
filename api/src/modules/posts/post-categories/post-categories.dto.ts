import { PartialType } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CreatePostCategoryDto {
  @IsString()
  name: string;

  @IsString()
  slug: string;
}

export class UpdatePostCategoryDto extends PartialType(CreatePostCategoryDto) {}
