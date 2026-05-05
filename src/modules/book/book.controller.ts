// import {
//   Body,
//   Controller,
//   Delete,
//   Get,
//   HttpStatus,
//   Param,
//   Patch,
//   Post,
//   Query,
//   UseGuards,
// } from '@nestjs/common';
// import { UserRole } from '@prisma/client';
// import { CurrentUser } from 'src/common/decorators/current-user.decorator';
// import { Roles } from 'src/common/decorators/roles.decorator';
// import { JwtAuthGuard } from 'src/common/guards/jwt-auth-guard';
// import { RolesGuard } from 'src/common/guards/roles-guard';
// import type { JwtDecodedUser } from 'src/common/interfaces/jwt-decoded-user.interface';
// import { CreateBookDto } from './dto/create-book.dto';
// import { QueryBookDto } from './dto/query.book.dto';
// import { UpdateBookDto } from './dto/update-book.dto';
// import { BookService } from './services/book.service';

// @Controller('books')
// export class BookController {
//   constructor(private readonly bookService: BookService) {}

//   // CREATE BOOK =================
//   @Post('/create')
//   @UseGuards(JwtAuthGuard, RolesGuard)
//   @Roles(UserRole.CONTENT_MANAGER)
//   async create(
//     @Body() dto: CreateBookDto,
//     @CurrentUser() currentUser: JwtDecodedUser,
//   ) {
//     // NOTE: replace with your auth user id extractor
//     const contentManagerId = currentUser.profileId;

//     const result = await this.bookService.create(contentManagerId, dto);

//     return {
//       statusCode: HttpStatus.CREATED,
//       message: 'Book created successfully',
//       data: result,
//     };
//   }

//   // GET ALL BOOKS =================
//   @Get('/get-all')
//   async findAll(@Query() query: QueryBookDto) {
//     const result = await this.bookService.findAll(query);

//     return {
//       statusCode: HttpStatus.OK,
//       message: 'Books retrieved successfully',
//       ...result,
//     };
//   }

//   // GET CONTENT MANAGER BOOKS =================
//   @Get('my-books')
//   @UseGuards(JwtAuthGuard, RolesGuard)
//   @Roles(UserRole.CONTENT_MANAGER)
//   async getMyBooks(
//     @Query() query: QueryBookDto,
//     @CurrentUser() currentUser: JwtDecodedUser,
//   ) {
//     const contentManagerId = currentUser.profileId;

//     const result = await this.bookService.getContentManagerBooks(
//       contentManagerId,
//       query,
//     );

//     return {
//       statusCode: HttpStatus.OK,
//       message: 'Content manager books retrieved successfully',
//       ...result,
//     };
//   }

//   // GET SINGLE BOOK =================
//   @Get(':id')
//   async findOne(@Param('id') id: string) {
//     const result = await this.bookService.findOne(id);

//     return {
//       statusCode: HttpStatus.OK,
//       message: 'Book retrieved successfully',
//       data: result,
//     };
//   }

//   // UPDATE BOOK =================
//   @Patch(':id')
//   @UseGuards(JwtAuthGuard, RolesGuard)
//   @Roles(UserRole.CONTENT_MANAGER, UserRole.ADMIN)
//   async update(
//     @Param('id') id: string,
//     @Body() dto: UpdateBookDto,
//     @CurrentUser() currentUser: JwtDecodedUser,
//   ) {
//     const result = await this.bookService.update(
//       currentUser.profileId,
//       id,
//       dto,
//     );

//     return {
//       statusCode: HttpStatus.OK,
//       message: 'Book updated successfully',
//       data: result,
//     };
//   }

//   // DELETE BOOK  =================
//   @Delete(':id')
//   @UseGuards(JwtAuthGuard, RolesGuard)
//   @Roles(UserRole.CONTENT_MANAGER, UserRole.ADMIN)
//   async remove(
//     @Param('id') id: string,
//     @CurrentUser() currentUser: JwtDecodedUser,
//   ) {
//     const result = await this.bookService.remove(currentUser.profileId, id);

//     return {
//       statusCode: HttpStatus.OK,
//       message: 'Book deleted successfully',
//       data: result,
//     };
//   }
// }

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

import { CreateBookDto } from './dto/create-book.dto';
import { QueryBookDto } from './dto/query.book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { BookViewService } from './services/book-view.service';
import { BookService } from './services/book.service';
import { ReadingProgressService } from './services/reading-progress.service';

@Controller('books')
export class BookController {
  constructor(
    private readonly bookService: BookService,
    private readonly bookViewService: BookViewService,
    private readonly readingProgressService: ReadingProgressService,
  ) {}

  // ================= CREATE BOOK =================
  @Post('/create')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.CONTENT_MANAGER)
  async create(
    @Body() dto: CreateBookDto,
    @CurrentUser() currentUser: JwtDecodedUser,
  ) {
    const contentManagerId = currentUser.profileId;

    const result = await this.bookService.create(contentManagerId, dto);

    return {
      statusCode: HttpStatus.CREATED,
      message: 'Book created successfully',
      data: result,
    };
  }

  // ================= GET ALL BOOKS =================
  @Get('/get-all')
  async findAll(@Query() query: QueryBookDto) {
    const result = await this.bookService.findAll(query);

    return {
      statusCode: HttpStatus.OK,
      message: 'Books retrieved successfully',
      ...result,
    };
  }

  // ================= MY BOOKS =================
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

  // ================= GET SINGLE BOOK =================
  @Get(':id')
  async findOne(
    @Param('id') id: string,
    @CurrentUser() currentUser?: JwtDecodedUser, // optional
  ) {
    const userId = currentUser?.profileId || null;

    // 🔥 Track view (non-blocking)
    this.bookViewService.trackView(userId, id);

    const result = await this.bookService.findOne(id);

    return {
      statusCode: HttpStatus.OK,
      message: 'Book retrieved successfully',
      data: result,
    };
  }

  // ================= UPDATE BOOK =================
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

  // ================= DELETE BOOK =================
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

  // ================= TRACK VIEW (optional explicit endpoint) =================
  @Post(':id/view')
  async trackView(
    @Param('id') bookId: string,
    @CurrentUser() currentUser?: JwtDecodedUser,
  ) {
    const userId = currentUser?.profileId || null;

    await this.bookViewService.trackView(userId, bookId);

    return {
      statusCode: HttpStatus.OK,
      message: 'View tracked successfully',
    };
  }

  // ================= UPDATE READING PROGRESS =================
  @Post(':id/progress')
  @UseGuards(JwtAuthGuard)
  async updateProgress(
    @Param('id') bookId: string,
    @Body() body: { lastPage?: number; lastChapter?: number },
    @CurrentUser() currentUser: JwtDecodedUser,
  ) {
    const userId = currentUser.profileId;

    await this.readingProgressService.updateProgress(userId, bookId, body);

    return {
      statusCode: HttpStatus.OK,
      message: 'Reading progress updated',
    };
  }

  // ================= CONTINUE READING =================
  @Get('continue-reading')
  @UseGuards(JwtAuthGuard)
  async getContinueReading(@CurrentUser() currentUser: JwtDecodedUser) {
    const userId = currentUser.profileId;

    const data = await this.readingProgressService.getContinueReading(userId);

    return {
      statusCode: HttpStatus.OK,
      message: 'Continue reading fetched successfully',
      data,
    };
  }

  // ================= RECENTLY VIEWED =================
  @Get('recently-viewed')
  @UseGuards(JwtAuthGuard)
  async getRecentlyViewed(@CurrentUser() currentUser: JwtDecodedUser) {
    const userId = currentUser.profileId;

    const data = await this.bookViewService.getRecentlyViewed(userId);

    return {
      statusCode: HttpStatus.OK,
      message: 'Recently viewed books fetched',
      data,
    };
  }
}
