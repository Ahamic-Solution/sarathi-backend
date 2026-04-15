import { Module } from '@nestjs/common';
import { EmailListener } from 'src/common/events/listeners/email.listener';
import { EmailService } from './email.service';

@Module({
  providers: [EmailService, EmailListener],
  exports: [EmailService],
})
export class EmailModule {}
