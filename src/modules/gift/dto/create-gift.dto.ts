import { GiftStatus } from '@prisma/client';
import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class CreateGiftDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(120)
  name: string;

  @IsNotEmpty()
  @IsString()
  nameBn: string;

  @IsNotEmpty()
  @IsString()
  categoryId: string;

  @IsOptional()
  @IsString()
  imageUrl?: string;

  @IsInt()
  @Min(1)
  pointsRequired: number;

  @IsInt()
  @Min(0)
  stock: number;

  @IsOptional()
  @IsEnum(GiftStatus)
  status?: GiftStatus;

  @IsOptional()
  @IsString()
  description?: string;
}