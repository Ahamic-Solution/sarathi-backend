import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';

import { EmailService } from 'src/common/utils/email/email.service';
import registrationSuccessEmailBody from 'src/modules/email/templates/registrationSuccessEmailBody';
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
