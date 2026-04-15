import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import registrationSuccessEmailBody from 'src/common/emails/registerSuccessEmailBody';
import { EmailService } from 'src/common/utils/email/email.service';
import { EMAIL_EVENTS } from '../event.constants';

@Injectable()
export class EmailListener {
  constructor(private emailService: EmailService) {}

  @OnEvent(EMAIL_EVENTS.USER_CREATED)
  async handleUserCreated(payload: {
    email: string;
    name: string;
    verifyCode: number;
  }) {
    await this.emailService.sendEmail({
      email: payload.email,
      subject: 'Welcome to our platform',
      html: registrationSuccessEmailBody(payload.name, payload.verifyCode),
    });
  }
}
