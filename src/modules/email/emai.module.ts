import { Module } from '@nestjs/common';
import { EmailService } from './emai.service';
import { EmailListener } from './listeners/email.listener';

@Module({
  providers: [EmailService, EmailListener],
  exports: [EmailService],
})
export class EmailModule {}
