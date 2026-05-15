import { HinduMonth, Paksha } from '@prisma/client';
import {
  IsArray,
  IsBoolean,
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateEkadashiDto {
  @IsNotEmpty({ message: 'Name is required' })
  @IsString({ message: 'Name must be a string' })
  name: string;

  @IsNotEmpty({ message: 'Start date time is required' })
  @IsDateString(
    {},
    { message: 'Start date time must be a valid ISO date string' },
  )
  startDateTime: string;

  @IsNotEmpty({ message: 'End date time is required' })
  @IsDateString(
    {},
    { message: 'End date time must be a valid ISO date string' },
  )
  endDateTime: string;
  @IsNotEmpty({ message: 'Paksha is required' })
  @IsEnum(Paksha, {
    message: `Paksha must be one of: ${Object.values(Paksha).join(', ')}`,
  })
  paksha: Paksha;

  @IsOptional()
  @IsString({ message: 'Type must be a string' })
  type?: string;

  @IsNotEmpty({ message: 'Hindu month is required' })
  @IsEnum(HinduMonth, {
    message: `Hindu month must be one of: ${Object.values(HinduMonth).join(', ')}`,
  })
  hinduMonth: HinduMonth;

  @IsOptional()
  @IsString({ message: 'Deity must be a string' })
  deity?: string;

  // Arrays
  @IsArray({ message: 'Allowed foods must be an array' })
  @IsString({ each: true, message: 'Each allowed food must be a string' })
  allowedFoods: string[];

  @IsArray({ message: 'Avoid foods must be an array' })
  @IsString({ each: true, message: 'Each avoid food must be a string' })
  avoidFoods: string[];

  @IsArray({ message: 'Puja steps must be an array' })
  @IsString({ each: true, message: 'Each puja step must be a string' })
  pujaSteps: string[];

  @IsArray({ message: 'Mantras must be an array' })
  @IsString({ each: true, message: 'Each mantra must be a string' })
  mantras: string[];

  @IsArray({ message: 'Fasting rules must be an array' })
  @IsString({ each: true, message: 'Each fasting rule must be a string' })
  fastingRules: string[];

  @IsArray({ message: 'Spiritual benefits must be an array' })
  @IsString({ each: true, message: 'Each spiritual benefit must be a string' })
  spiritualBenefits: string[];

  @IsOptional()
  @IsString({ message: 'History must be a string' })
  history?: string;

  @IsOptional()
  @IsString({ message: 'Description must be a string' })
  description?: string;

  @IsOptional()
  @IsString({ message: 'Image URL must be a string' })
  imageUrl?: string;

  @IsOptional()
  @IsDateString({}, { message: 'Parana time must be a valid ISO date string' })
  paranaTime?: string;

  @IsOptional()
  @IsBoolean({ message: 'isFeatured must be a boolean value' })
  isFeatured?: boolean;
}
