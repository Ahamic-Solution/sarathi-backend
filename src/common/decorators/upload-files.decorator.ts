// src/common/decorators/upload-files.decorator.ts
import { applyDecorators, UseInterceptors } from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { S3UploadService } from '../services/s3-upload.service';

const s3UploadService = new S3UploadService();

export const UploadFiles = (fields: string[]) => {
  const multerFields = fields.map((field) => ({
    name: field,
    maxCount: 1,
  }));

  return applyDecorators(
    UseInterceptors(
      FileFieldsInterceptor(multerFields, {
        storage: s3UploadService.getMulterStorage(),
      }),
    ),
  );
};
