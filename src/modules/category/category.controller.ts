import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { Roles } from 'src/common/decorators/roles.decorator';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth-guard';
import { RolesGuard } from 'src/common/guards/roles-guard';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Controller('category')
@UseGuards(JwtAuthGuard, RolesGuard)
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Post('create')
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  async createCategory(@Body() dto: CreateCategoryDto) {
    const result = await this.categoryService.createCategoryIntoDB(dto);
    return {
      statusCode: HttpStatus.CREATED,
      message: 'Category created successfully',
      data: result,
    };
  }

  @Get('get-all')
  async getAllCategories(@Query() query: Record<string, unknown>) {
    const result = await this.categoryService.getAllCategoriesFromDB(query);
    return {
      statusCode: HttpStatus.OK,
      message: 'Categories retrieved successfully',
      data: result,
    };
  }

  @Get('get-single/:id')
  async getSingleCategory(@Param('id') id: string) {
    const result = await this.categoryService.getSingleCategoryFromDB(id);

    return {
      statusCode: HttpStatus.OK,
      message: 'Category retrieved successfully',
      data: result,
    };
  }

  @Patch('update/:id')
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  async updateCategory(
    @Param('id') id: string,
    @Body() dto: UpdateCategoryDto,
  ) {
    const result = await this.categoryService.updateCategoryIntoDB(id, dto);

    return {
      statusCode: HttpStatus.OK,
      message: 'Category updated successfully',
      data: result,
    };
  }

  @Patch('change-status/:id')
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  async changeStatus(@Param('id') id: string) {
    const result = await this.categoryService.changeCategoryStatusIntoDB(id);

    return {
      statusCode: HttpStatus.OK,
      message: result.isActive ? 'Category activated' : 'Category deactivated',
      data: result,
    };
  }
}
