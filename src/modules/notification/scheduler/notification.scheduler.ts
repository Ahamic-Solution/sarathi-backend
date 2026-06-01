import { InjectQueue } from '@nestjs/bull';
import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import type { Queue } from 'bull';
import { PrismaService } from 'src/prisma/prisma.service';
import { NotificationService } from '../notification.service';

@Injectable()
export class NotificationScheduler {
  private readonly logger = new Logger(NotificationScheduler.name);

  constructor(
    private prisma: PrismaService,
    private notificationService: NotificationService,
    @InjectQueue('notifications') private queue: Queue,
  ) {}

  // Runs every minute — picks up scheduled notifications
  @Cron(CronExpression.EVERY_MINUTE)
  async processScheduled() {
    const due = await this.prisma.notification.findMany({
      where: {
        scheduledAt: { lte: new Date() },
        sentAt: null,
        isDeleted: false,
      },
    });

    for (const notification of due) {
      await this.queue.add('send', notification, {
        attempts: 3,
        backoff: { type: 'exponential', delay: 5000 },
      });
    }

    // due length ----------------------------
    if (due.length) {
      this.logger.log(`Queued ${due.length} scheduled notifications`);
    }
  }
}
