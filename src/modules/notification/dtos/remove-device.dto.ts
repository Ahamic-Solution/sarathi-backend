// remove-device.dto.ts

import { IsNotEmpty, IsString } from 'class-validator';

export class RemoveDeviceDto {
  @IsString()
  @IsNotEmpty()
  fcmToken: string;
}
