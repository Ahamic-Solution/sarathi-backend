import { BadRequestException, Injectable } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { FILE_UPLOAD_CONFIG } from '../config/file.config';
import { CreateUploadDto } from '../dto/create-upload.dto';
import { StorageService } from './storage.service';

@Injectable()
export class FileService {
  constructor(private storage: StorageService) {}

  async generateUpload(dto: CreateUploadDto, userId: string) {
    const config = FILE_UPLOAD_CONFIG[dto.type];

    if (!config) throw new BadRequestException('Invalid file type');

    // size validation
    if (dto.size > config.maxSize) {
      throw new BadRequestException('File too large');
    }

    // mime validation
    if (!config.allowedMimeTypes.includes(dto.mimeType)) {
      throw new BadRequestException('Invalid file type');
    }

    const uniqueName = `${uuid()}-${dto.fileName}`;
    const key = `${config.path}/${userId}/${uniqueName}`;

    const uploadUrl = await this.storage.getUploadUrl(key, dto.mimeType);
    const fileUrl = this.storage.getPublicUrl(key);

    return {
      uploadUrl,
      fileUrl,
      key,
    };
  }

  async generateMultipleUploads(dtos: CreateUploadDto[], userId: string) {
    if (!dtos || dtos.length === 0) {
      throw new BadRequestException('No files provided');
    }

    const type = dtos[0].type;
    const config = FILE_UPLOAD_CONFIG[type];

    if (!config) throw new BadRequestException('Invalid file type');

    if (dtos.length > config.maxCount) {
      throw new BadRequestException(`Max ${config.maxCount} files allowed`);
    }

    for (const dto of dtos) {
      if (dto.type !== type) {
        throw new BadRequestException('All files must be same type');
      }

      if (dto.size > config.maxSize) {
        throw new BadRequestException(`${dto.fileName} exceeds max size`);
      }

      if (!config.allowedMimeTypes.includes(dto.mimeType)) {
        throw new BadRequestException(`${dto.fileName} has invalid type`);
      }
    }

    return Promise.all(
      dtos.map(async (dto) => {
        const uniqueName = `${uuid()}-${dto.fileName}`;
        const key = `${config.path}/${userId}/${uniqueName}`;

        const uploadUrl = await this.storage.getUploadUrl(key, dto.mimeType);

        const fileUrl = this.storage.getPublicUrl(key);

        return {
          uploadUrl,
          fileUrl,
          key,
        };
      }),
    );
  }
}
