import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { Roles } from 'src/common/decorators/roles.decorator';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth-guard';
import { RolesGuard } from 'src/common/guards/roles-guard';
import type { JwtDecodedUser } from 'src/common/interfaces/jwt-decoded-user.interface';
import { BookService } from './book.service';
import { CreateBookDto } from './dto/create-book.dto';
import { QueryBookDto } from './dto/query.book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Controller('books')
export class BookController {
  constructor(private readonly bookService: BookService) {}

  // CREATE BOOK =================
  @Post('/create')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.CONTENT_MANAGER)
  async create(
    @Body() dto: CreateBookDto,
    @CurrentUser() currentUser: JwtDecodedUser,
  ) {
    // NOTE: replace with your auth user id extractor
    const contentManagerId = currentUser.profileId;

    const result = await this.bookService.create(contentManagerId, dto);

    return {
      statusCode: HttpStatus.CREATED,
      message: 'Book created successfully',
      data: result,
    };
  }

  // GET ALL BOOKS =================
  @Get('/get-all')
  async findAll(@Query() query: QueryBookDto) {
    const result = await this.bookService.findAll(query);

    return {
      statusCode: HttpStatus.OK,
      message: 'Books retrieved successfully',
      ...result,
    };
  }

  // GET CONTENT MANAGER BOOKS =================
  @Get('my-books')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.CONTENT_MANAGER)
  async getMyBooks(
    @Query() query: QueryBookDto,
    @CurrentUser() currentUser: JwtDecodedUser,
  ) {
    const contentManagerId = currentUser.profileId;

    const result = await this.bookService.getContentManagerBooks(
      contentManagerId,
      query,
    );

    return {
      statusCode: HttpStatus.OK,
      message: 'Content manager books retrieved successfully',
      ...result,
    };
  }

  // GET SINGLE BOOK =================
  @Get(':id')
  async findOne(@Param('id') id: string) {
    const result = await this.bookService.findOne(id);

    return {
      statusCode: HttpStatus.OK,
      message: 'Book retrieved successfully',
      data: result,
    };
  }

  // UPDATE BOOK =================
  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.CONTENT_MANAGER, UserRole.ADMIN)
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateBookDto,
    @CurrentUser() currentUser: JwtDecodedUser,
  ) {
    const result = await this.bookService.update(
      currentUser.profileId,
      id,
      dto,
    );

    return {
      statusCode: HttpStatus.OK,
      message: 'Book updated successfully',
      data: result,
    };
  }

  // DELETE BOOK  =================
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.CONTENT_MANAGER, UserRole.ADMIN)
  async remove(
    @Param('id') id: string,
    @CurrentUser() currentUser: JwtDecodedUser,
  ) {
    const result = await this.bookService.remove(currentUser.profileId, id);

    return {
      statusCode: HttpStatus.OK,
      message: 'Book deleted successfully',
      data: result,
    };
  }
}
