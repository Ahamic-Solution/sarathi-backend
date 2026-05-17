import { GiftRedemptionStatus } from '@prisma/client';
import { IsEnum, IsNotEmpty } from 'class-validator';

export class ChangeStatusDto {
  @IsNotEmpty({ message: 'Status type is required' })
  @IsEnum(GiftRedemptionStatus, {
    message: `Status must be one of: ${Object.values(GiftRedemptionStatus).join(', ')}`,
  })
  status: GiftRedemptionStatus;
}
