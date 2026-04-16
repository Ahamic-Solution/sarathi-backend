import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';

import registrationSuccessEmailBody from 'src/modules/email/templates/registrationSuccessEmailBody';
import { EMAIL_EVENTS } from '../constant/event.constants';
import { EmailService } from '../emai.service';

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
      subject: 'সারথি - আপনার ওটিপি কোড এবং স্বাগতম!',
      html: registrationSuccessEmailBody(payload.name, payload.verifyCode),
    });
  }
}
