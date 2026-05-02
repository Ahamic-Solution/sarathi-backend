import { Body, Controller, Post, Req } from '@nestjs/common';
import { CreateUploadDto } from './dto/create-upload.dto';
import { FileService } from './services/file.service';

@Controller('files')
export class FileController {
  constructor(private fileService: FileService) {}

  @Post('upload-url')
  async getUploadUrl(@Body() dto: CreateUploadDto, @Req() req) {
    const userId = req.user.id;
    return this.fileService.generateUpload(dto, userId);
  }

  @Post('upload-urls')
  async getUploadUrls(@Body() dtos: CreateUploadDto[], @Req() req) {
    const userId = req.user.id;

    return this.fileService.generateMultipleUploads(dtos, userId);
  }
}
