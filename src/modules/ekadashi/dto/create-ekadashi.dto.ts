import {
  IsArray,
  IsBoolean,
  IsDateString,
  IsInt,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateEkadashiDto {
  @IsString()
  name: string;

  @IsString()
  nameBn: string;

  @IsString()
  slug: string;

  @IsDateString()
  date: string;

  @IsOptional()
  @IsDateString()
  startTime?: string;

  @IsOptional()
  @IsDateString()
  endTime?: string;

  @IsString()
  paksha: string;

  @IsOptional()
  @IsString()
  type?: string;

  @IsString()
  hinduMonth: string;

  @IsInt()
  year: number;

  @IsOptional()
  @IsString()
  deity?: string;

  // Arrays
  @IsArray()
  @IsString({ each: true })
  allowedFoods: string[];

  @IsArray()
  @IsString({ each: true })
  avoidFoods: string[];

  @IsArray()
  @IsString({ each: true })
  pujaSteps: string[];

  @IsArray()
  @IsString({ each: true })
  mantras: string[];

  // Content
  @IsOptional()
  @IsString()
  fastingRules?: string;

  @IsOptional()
  @IsString()
  spiritualBenefits?: string;

  @IsOptional()
  @IsString()
  history?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  imageUrl?: string;

  @IsOptional()
  @IsDateString()
  paranaTime?: string;

  @IsOptional()
  @IsBoolean()
  isFeatured?: boolean;
}
