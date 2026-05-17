import {
  IsDefined,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class RedeemGiftDto {
  @IsNotEmpty({ message: 'Gift ID is required' })
  @IsString({ message: 'Gift ID must be a string' })
  giftId: string;
  @IsDefined({ message: 'First name is required' })
  @IsString({ message: 'First name must be a string' })
  @MaxLength(100, { message: 'First name cannot exceed 100 characters' })
  deliveryFirstName: string;
  @IsString({ message: 'Last name must be a string' })
  @MaxLength(100, { message: 'Last name cannot exceed 100 characters' })
  @IsNotEmpty({ message: 'Last name is required' })
  deliveryLastName: string;
  @IsNotEmpty({ message: 'Delivery address is required' })
  @IsString({ message: 'Delivery address must be a string' })
  deliveryAddress: string;
  @IsNotEmpty({ message: 'Thana is required' })
  @IsString({ message: 'Thana must be a string' })
  deliveryThana: string;
  @IsNotEmpty({ message: 'District is required' })
  @IsString({ message: 'District must be a string' })
  deliveryDistrict: string;
  @IsNotEmpty({ message: 'Phone number is required' })
  @IsString({ message: 'Phone number must be a string' })
  @MaxLength(20, { message: 'Phone number is too long' })
  deliveryPhone: string;
  @IsNotEmpty({ message: 'Email is required' })
  @IsEmail({}, { message: 'Invalid email format' })
  deliveryEmail: string;

  @IsOptional()
  @IsString({ message: 'Delivery comment must be a string' })
  deliveryComment?: string;
}
