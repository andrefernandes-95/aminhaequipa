import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
} from 'class-validator';
import { PublicationType } from 'generated/prisma/enums';

export class CreatePublicationDto {
  @IsString()
  title: string;

  @IsString()
  slug: string;

  @IsString()
  body: string;

  @IsEnum(PublicationType)
  type: PublicationType;

  @IsInt()
  categoryId: number;

  @IsInt()
  teamId: number;

  @IsOptional()
  @IsInt()
  parentId?: number;

  @IsOptional()
  @IsBoolean()
  published?: boolean;
}
