import { PartialType } from '@nestjs/swagger';
import { IsBoolean, IsInt, IsOptional, IsString } from 'class-validator';

export class CreatePageDto {
  @IsString()
  title: string;

  @IsString()
  slug: string;

  @IsString()
  body: string;

  @IsInt()
  categoryId: number;

  @IsOptional()
  @IsInt()
  teamId?: number;

  @IsOptional()
  @IsInt()
  parentId?: number;

  @IsBoolean()
  published: boolean;
}

export class UpdatePageDto extends PartialType(CreatePageDto) {}
