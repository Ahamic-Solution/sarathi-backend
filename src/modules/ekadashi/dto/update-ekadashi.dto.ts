import { PartialType } from '@nestjs/mapped-types';
import { CreateEkadashiDto } from './create-ekadashi.dto';

export class UpdateEkadashiDto extends PartialType(CreateEkadashiDto) {}
