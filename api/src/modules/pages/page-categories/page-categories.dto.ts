import { PartialType } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString } from 'class-validator';

export class CreatePageCategoryDto {
  @IsString()
  name: string;

  @IsString()
  slug: string;

  @IsOptional()
  teamId?: number;
}

export class UpdatePageCategoryDto extends PartialType(CreatePageCategoryDto) {}
