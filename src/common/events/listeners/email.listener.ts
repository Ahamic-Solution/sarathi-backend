import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { EmailService } from 'src/common/utils/email/email.service';
import { EVENTS } from '../event.constants';

@Injectable()
export class EmailListener {
  constructor(private emailService: EmailService) {}

  @OnEvent(EVENTS.USER_CREATED)
  async handleUserCreated(payload: {
    email: string;
    name: string;
    verifyCode: number;
  }) {
    await this.emailService.sendEmail({
      email: payload.email,
      subject: 'Welcome to our platform',
      html: `
        <h1>Hello ${payload.name}</h1>
        <p>Your verification code is: ${payload.verifyCode}</p>
      `,
    });
  }
}
