import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class ResetPasswordDto {
  @IsNotEmpty({ message: 'Email is required' })
  @IsEmail()
  email: string;
  @IsString({ message: 'Otp must be a string' })
  @IsNotEmpty({ message: 'Otp is required!' })
  otp: string;
  @IsString({ message: 'New password be a string' })
  @IsNotEmpty({ message: 'New password  is required' })
  newPassword: string;
  @IsString({ message: 'Confirm new password must be a string' })
  @IsNotEmpty({ message: 'Confirm new password is required' })
  confirmNewPassword: string;
}
