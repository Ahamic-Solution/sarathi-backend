import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class RedeemGiftDto {
  @IsNotEmpty()
  giftId: string;

  @IsOptional()
  @IsString()
  deliveryFirstName?: string;

  @IsOptional()
  @IsString()
  deliveryLastName?: string;

  @IsOptional()
  @IsString()
  deliveryAddress?: string;

  @IsOptional()
  @IsString()
  deliveryThana?: string;

  @IsOptional()
  @IsString()
  deliveryDistrict?: string;

  @IsOptional()
  @IsString()
  deliveryPhone?: string;

  @IsOptional()
  @IsString()
  deliveryEmail?: string;

  @IsOptional()
  @IsString()
  deliveryComment?: string;
}