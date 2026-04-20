import { Gender } from '@prisma/client';
import { Transform } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
// make changes
export class CreateAdminDto {
  @IsNotEmpty({ message: 'Name is required' })
  @IsString({ message: 'Name must be a string' })
  name: string;
  @IsNotEmpty({ message: 'Email is required' })
  @IsEmail({}, { message: 'Email is not valid' })
  @IsString({ message: 'Email is must be a string' })
  email: string;
  @IsString({ message: 'Phone number must be a string' })
  phone?: string;
  @IsNumber({}, { message: 'Age must be a number' })
  age?: number;
  @IsOptional()
  @IsString({ message: 'Profile image must be a string' })
  profile_image?: string;
  @Transform(({ value }) => {
    if (value === '' || value === null) return undefined;
    return value;
  })
  @IsOptional()
  @IsEnum(Gender, { message: 'Gender must be male or female' })
  gender?: Gender | null;
  @IsString({ message: 'Password must be string' })
  @IsNotEmpty({ message: 'Password is required' })
  password: string;
  @IsNotEmpty({ message: 'Confirm password is required' })
  @IsString({ message: 'Confirm password must be a string' })
  confirmPassword: string;
}
