import { Module } from '@nestjs/common';
import { EmailModule } from 'src/common/utils/email/email.module';
import { EmailListener } from './listeners/email.listener';

@Module({
  imports: [EmailModule],
  providers: [EmailListener],
})
export class EventModule {}
