import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
  IsUUID,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateTempleDto {
  @IsString({ message: 'Temple name must be a string' })
  @IsNotEmpty({ message: 'Temple name is required' })
  @MinLength(2)
  @MaxLength(200)
  name: string;

  @IsOptional()
  @IsString()
  @MaxLength(5000)
  description?: string;

  @IsOptional()
  @IsString()
  @MaxLength(5000)
  history?: string;

  @IsOptional()
  @IsString()
  @MaxLength(3000)
  rules?: string;

  @IsOptional()
  @IsString()
  @MaxLength(3000)
  benefits?: string;

  @IsUUID('4', { message: 'Invalid category ID' })
  categoryId: string;

  @IsNumber({}, { message: 'Latitude must be a number' })
  latitude: number;

  @IsNumber({}, { message: 'Longitude must be a number' })
  longitude: number;

  @IsString()
  @IsNotEmpty()
  address: string;

  @IsOptional()
  @IsString()
  city?: string;

  @IsOptional()
  @IsString()
  district?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsUrl({}, { message: 'Website must be valid URL' })
  website?: string;

  @IsOptional()
  @IsUrl({}, { message: 'Cover image must be valid URL' })
  cover_image?: string;

  @IsOptional()
  @IsArray()
  images?: string[];
}
