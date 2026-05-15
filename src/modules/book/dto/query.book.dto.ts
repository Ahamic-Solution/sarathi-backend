import { Type } from 'class-transformer';
import { IsOptional } from 'class-validator';
type BookSortField = 'createdAt' | 'title' | 'author' | 'isFeatured';
export class QueryBookDto {
  @IsOptional()
  searchTerm?: string;

  @IsOptional()
  categoryId?: string;

  @IsOptional()
  isActive?: boolean;

  @IsOptional()
  isFeatured?: boolean;

  @IsOptional()
  sortBy?: BookSortField = 'createdAt';

  @IsOptional()
  sortOrder?: 'asc' | 'desc' = 'desc';

  @Type(() => Number)
  @IsOptional()
  page?: number = 1;

  @Type(() => Number)
  @IsOptional()
  limit?: number = 10;

  @IsOptional()
  sort?: 'latest' | 'popular' | 'featured';
}
