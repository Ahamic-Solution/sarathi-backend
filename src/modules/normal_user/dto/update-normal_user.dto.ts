import { PartialType } from '@nestjs/mapped-types';
import { CreateNormalUserDto } from './create-normal_user.dto';

export class UpdateNormalUserDto extends PartialType(CreateNormalUserDto) {}
