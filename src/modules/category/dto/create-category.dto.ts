import { CategoryType } from '@prisma/client';
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';

export class CreateCategoryDto {
  @IsNotEmpty({ message: 'Category name is required' })
  @IsString({ message: 'Category name must be a string' })
  @MaxLength(100, {
    message: 'Category name cannot be longer than 100 characters',
  })
  name: string;

  @IsNotEmpty({ message: 'Category type is required' })
  @IsEnum(CategoryType, {
    message: `Category type must be one of: ${Object.values(CategoryType).join(', ')}`,
  })
  type: CategoryType;

  @IsOptional()
  @IsString({ message: 'Icon must be a string' })
  @MaxLength(255, {
    message: 'Icon URL/path cannot exceed 255 characters',
  })
  icon?: string;

  @IsOptional()
  @IsString({ message: 'Description must be a string' })
  @MaxLength(500, {
    message: 'Description cannot be longer than 500 characters',
  })
  description?: string;

  @IsOptional()
  @IsUUID('4', { message: 'Parent ID must be a valid UUID' })
  parentId?: string;
}
