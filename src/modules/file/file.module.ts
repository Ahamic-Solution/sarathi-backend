import { Module } from '@nestjs/common';
import { FileController } from './file.controller';
import { FileService } from './services/file.service';
import { StorageService } from './services/storage.service';

@Module({
  providers: [FileService, StorageService],
  controllers: [FileController],
})
export class FileModule {}
