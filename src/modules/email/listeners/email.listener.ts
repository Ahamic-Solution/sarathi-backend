import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';

import registrationSuccessEmailBody from 'src/modules/email/templates/registrationSuccessEmailBody';
import { EMAIL_EVENTS } from '../constant/event.constants';
import { EmailService } from '../emai.service';
import adminCreationEmailBody from '../templates/adminCreationEmailBody';
import { contentManagerEmailBody } from '../templates/contentManagerEmailBody';
import resetPasswordEmailBody from '../templates/resetPasswordEmailBody';
import { supportManagerEmailBody } from '../templates/supportManagerEmailBody';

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

  // forgot password
  @OnEvent(EMAIL_EVENTS.ADMIN_CREATED)
  async handleAdminCreate(payload: {
    name: string;
    email: string;
    password: string;
  }) {
    await this.emailService.sendEmail({
      email: payload.email,
      subject: 'সারথি অ্যাডমিন প্যানেল: আপনার লগইন ক্রেডেনশিয়াল!',
      html: adminCreationEmailBody(
        payload.name,
        payload.email,
        payload.password,
      ),
    });
  }

  // support manager create
  @OnEvent(EMAIL_EVENTS.SUPPORT_MANAGER_CREATED)
  async handleSupportManagerCreate(payload: {
    name: string;
    email: string;
    password: string;
  }) {
    await this.emailService.sendEmail({
      email: payload.email,
      subject: 'সারথি সাপোর্ট প্যানেল: আপনার অ্যাক্সেস ডিটেইলস!',
      html: supportManagerEmailBody(
        payload.name,
        payload.email,
        payload.password,
      ),
    });
  }
  // content manager create
  @OnEvent(EMAIL_EVENTS.CONTENT_MANAGER_CREATED)
  async handleContentManagerCreate(payload: {
    name: string;
    email: string;
    password: string;
  }) {
    await this.emailService.sendEmail({
      email: payload.email,
      subject: 'সারথি কনটেন্ট ম্যানেজমেন্ট: নতুন অ্যাকাউন্ট তৈরি করা হয়েছে!',
      html: contentManagerEmailBody(
        payload.name,
        payload.email,
        payload.password,
      ),
    });
  }
}
