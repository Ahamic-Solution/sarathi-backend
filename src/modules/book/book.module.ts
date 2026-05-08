import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { BookController } from './book.controller';
import { BookViewService } from './services/book-view.service';
import { BookService } from './services/book.service';
import { ReadingProgressService } from './services/reading-progress.service';

@Module({
  imports: [AuthModule],
  controllers: [BookController],
  providers: [BookService, BookViewService, ReadingProgressService],
})
export class BookModule {}
