import { PartialType } from '@nestjs/mapped-types';
import { CreateTempleDto } from './create-temple.dto';

export class UpdateTempleDto extends PartialType(CreateTempleDto) {}
