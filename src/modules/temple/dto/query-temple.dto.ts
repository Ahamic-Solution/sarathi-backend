import { Type } from 'class-transformer';
import { IsOptional } from 'class-validator';

export type TempleSortField =
  | 'createdAt'
  | 'name'
  | 'isVerified'
  | 'city'
  | 'district';

export class QueryTempleDto {
  @IsOptional()
  search?: string;

  @IsOptional()
  categoryId?: string;

  @IsOptional()
  city?: string;

  @IsOptional()
  district?: string;

  @IsOptional()
  isVerified?: boolean;

  @IsOptional()
  sortBy?: TempleSortField = 'createdAt';

  @IsOptional()
  sortOrder?: 'asc' | 'desc' = 'desc';

  @Type(() => Number)
  @IsOptional()
  page?: number = 1;

  @Type(() => Number)
  @IsOptional()
  limit?: number = 10;
}
