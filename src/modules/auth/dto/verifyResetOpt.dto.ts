import { IsNotEmpty } from 'class-validator';

export class VerifyResetOtpDto {
  @IsNotEmpty({ message: 'Reset code is required.' })
  resetCode: number;
  @IsNotEmpty({ message: 'Email is required.' })
  email: string;
}
