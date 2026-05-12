import { IsEmail, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class RedeemGiftDto {
  @IsNotEmpty({ message: 'Gift ID is required' })
  @IsString({ message: 'Gift ID must be a string' })
  giftId: string;

  @IsOptional()
  @IsString({ message: 'First name must be a string' })
  @MaxLength(100, { message: 'First name cannot exceed 100 characters' })
  deliveryFirstName?: string;

  @IsOptional()
  @IsString({ message: 'Last name must be a string' })
  @MaxLength(100, { message: 'Last name cannot exceed 100 characters' })
  deliveryLastName?: string;

  @IsOptional()
  @IsString({ message: 'Delivery address must be a string' })
  deliveryAddress?: string;

  @IsOptional()
  @IsString({ message: 'Thana must be a string' })
  deliveryThana?: string;

  @IsOptional()
  @IsString({ message: 'District must be a string' })
  deliveryDistrict?: string;

  @IsOptional()
  @IsString({ message: 'Phone number must be a string' })
  @MaxLength(20, { message: 'Phone number is too long' })
  deliveryPhone?: string;

  @IsOptional()
  @IsEmail({}, { message: 'Invalid email format' })
  deliveryEmail?: string;

  @IsOptional()
  @IsString({ message: 'Delivery comment must be a string' })
  deliveryComment?: string;
}