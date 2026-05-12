import { GiftStatus } from '@prisma/client';
import {
    IsEnum,
    IsInt,
    IsNotEmpty,
    IsOptional,
    IsString,
    MaxLength,
    Min,
} from 'class-validator';

export class CreateGiftDto {
  @IsNotEmpty({ message: 'Gift name is required' })
  @IsString({ message: 'Gift name must be a string' })
  @MaxLength(120, { message: 'Gift name cannot exceed 120 characters' })
  name: string;

  @IsNotEmpty({ message: 'Bangla gift name is required' })
  @IsString({ message: 'Bangla gift name must be a string' })
  nameBn: string;

  @IsNotEmpty({ message: 'Category is required' })
  @IsString({ message: 'Category ID must be a valid string' })
  categoryId: string;

  @IsOptional()
  @IsString({ message: 'Image URL must be a string' })
  imageUrl?: string;

  @IsNotEmpty({ message: 'Points required is mandatory' })
  @IsInt({ message: 'Points required must be a number' })
  @Min(1, { message: 'Points required must be at least 1' })
  pointsRequired: number;

  @IsNotEmpty({ message: 'Stock is required' })
  @IsInt({ message: 'Stock must be a number' })
  @Min(0, { message: 'Stock cannot be negative' })
  stock: number;

  @IsOptional()
  @IsEnum(GiftStatus, {
    message: `Status must be one of: ${Object.values(GiftStatus).join(', ')}`,
  })
  status?: GiftStatus;

  @IsOptional()
  @IsString({ message: 'Description must be a string' })
  description?: string;
}