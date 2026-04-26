import { Type } from 'class-transformer';
import { IsBoolean, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class QueryEkadashiDto {
  @IsOptional()
  @IsString({ message: 'Search must be a string' })
  search?: string;

  // English date filters
  @IsOptional()
  @Type(() => Date)
  fromDate?: Date;

  @IsOptional()
  @Type(() => Date)
  toDate?: Date;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'Month must be a number' })
  month?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'Year must be a number' })
  year?: number;

  // Bangla filters
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'Bangla day must be a number' })
  banglaDay?: number;

  @IsOptional()
  @IsString({ message: 'Bangla month must be a string' })
  banglaMonth?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'Bangla year must be a number' })
  banglaYear?: number;

  // Others
  @IsOptional()
  @IsString({ message: 'Paksha must be a string' })
  paksha?: string;

  @IsOptional()
  @IsString({ message: 'Type must be a string' })
  type?: string;

  @IsOptional()
  @IsBoolean({ message: 'isFeatured must be boolean' })
  isFeatured?: boolean;

  // Pagination
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'Page must be a number' })
  @Min(1, { message: 'Page must be at least 1' })
  page = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'Limit must be a number' })
  @Min(1, { message: 'Limit must be at least 1' })
  limit = 10;

  @IsOptional()
  @IsString({ message: 'SortBy must be a string' })
  sortBy = 'startDateTime';

  @IsOptional()
  @IsString({ message: 'Sort order must be a string' })
  sortOrder: 'asc' | 'desc' = 'asc';
}
