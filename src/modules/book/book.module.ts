import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { BookController } from './book.controller';
import { BookService } from './book.service';

@Module({
  imports: [AuthModule],
  controllers: [BookController],
  providers: [BookService],
})
export class BookModule {}
