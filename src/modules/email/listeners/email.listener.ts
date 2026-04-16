import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';

import registrationSuccessEmailBody from 'src/modules/email/templates/registrationSuccessEmailBody';
import { EMAIL_EVENTS } from '../constant/event.constants';
import { EmailService } from '../emai.service';
import resetPasswordEmailBody from '../templates/resetPasswordEmailBody';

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

  // forgot password
  @OnEvent(EMAIL_EVENTS.FORGOT_PASSWORD)
  async handleForgotPassword(payload: {
    email: string;
    name: string;
    verifyCode: number;
  }) {
    await this.emailService.sendEmail({
      email: payload.email,
      subject: 'সারথি - পাসওয়ার্ড রিসেট করার কোড!',
      html: resetPasswordEmailBody(payload.name, payload.verifyCode),
    });
  }
}
