import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class BookViewService {
  constructor(private readonly prisma: PrismaService) {}

  // debounce window (in milliseconds)
  private readonly VIEW_DEBOUNCE_MS = 30 * 1000; // 30 seconds

  // Track a book view
  async trackView(userId: string | null, bookId: string) {
    try {
      //increment global count
      await this.incrementGlobalView(bookId);

      if (!userId) return;

      const existing = await this.prisma.bookView.findUnique({
        where: {
          userId_bookId: {
            userId,
            bookId,
          },
        },
        select: {
          lastViewedAt: true,
        },
      });

      const now = new Date();

      if (existing) {
        const diff = now.getTime() - existing.lastViewedAt.getTime();

        // Skip if within debounce window
        if (diff < this.VIEW_DEBOUNCE_MS) {
          return;
        }

        await this.prisma.bookView.update({
          where: {
            userId_bookId: {
              userId,
              bookId,
            },
          },
          data: {
            viewCount: { increment: 1 },
            lastViewedAt: now,
          },
        });

        return;
      }

      await this.prisma.bookView.create({
        data: {
          userId,
          bookId,
          viewCount: 1,
          lastViewedAt: now,
        },
      });
    } catch (error) {
      console.error('BookView tracking error:', error);
    }
  }

  //Increment global book view count
  private async incrementGlobalView(bookId: string) {
    try {
      await this.prisma.book.update({
        where: { id: bookId },
        data: {
          viewCount: { increment: 1 },
        },
      });
    } catch (error) {
      console.error('Global view increment failed:', error);
    }
  }

  // Get recently viewed books by user
  async getRecentlyViewed(userId: string, limit = 10) {
    return this.prisma.bookView.findMany({
      where: { userId },
      orderBy: {
        lastViewedAt: 'desc',
      },
      take: limit,
      include: {
        book: {
          select: {
            id: true,
            title: true,
            coverImage: true,
            author: true,
          },
        },
      },
    });
  }
}
