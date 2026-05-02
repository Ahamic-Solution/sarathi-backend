import { IsEnum, IsString } from 'class-validator';
import { FileType } from '../enums/file-type.enum';

export class CreateUploadDto {
  @IsEnum(FileType)
  type: FileType;

  @IsString()
  fileName: string;

  @IsString()
  mimeType: string;

  size: number;
}
