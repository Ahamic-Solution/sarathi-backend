import { PartialType } from '@nestjs/mapped-types';
import { CreateSupportManagerDto } from './create-support-manager.dto';

export class UpdateSupportManagerDto extends PartialType(CreateSupportManagerDto) {}
