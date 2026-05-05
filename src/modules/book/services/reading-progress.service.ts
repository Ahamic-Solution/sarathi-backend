import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

interface UpdateProgressPayload {
  lastPage?: number;
  lastChapter?: number;
}

@Injectable()
export class ReadingProgressService {
  constructor(private readonly prisma: PrismaService) {}

  // ⏱ debounce window (milliseconds)
  private readonly PROGRESS_DEBOUNCE_MS = 15 * 1000; // 15 seconds

  /**
   * Update reading progress (with debounce)
   */
  async updateProgress(
    userId: string,
    bookId: string,
    payload: UpdateProgressPayload,
  ) {
    try {
      const now = new Date();

      // 1️⃣ Check existing progress
      const existing = await this.prisma.readingProgress.findUnique({
        where: {
          userId_bookId: {
            userId,
            bookId,
          },
        },
        select: {
          updatedAt: true,
          lastPage: true,
          lastChapter: true,
        },
      });

      // 2️⃣ Debounce logic
      if (existing) {
        const diff = now.getTime() - existing.updatedAt.getTime();

        // ⛔ Skip frequent updates (unless progress changed significantly)
        if (
          diff < this.PROGRESS_DEBOUNCE_MS &&
          existing.lastPage === payload.lastPage &&
          existing.lastChapter === payload.lastChapter
        ) {
          return;
        }
      }

      // 3️⃣ Upsert progress
      await this.prisma.readingProgress.upsert({
        where: {
          userId_bookId: {
            userId,
            bookId,
          },
        },
        update: {
          ...(payload.lastPage !== undefined && {
            lastPage: payload.lastPage,
          }),
          ...(payload.lastChapter !== undefined && {
            lastChapter: payload.lastChapter,
          }),
          updatedAt: now,
        },
        create: {
          userId,
          bookId,
          lastPage: payload.lastPage,
          lastChapter: payload.lastChapter,
        },
      });
    } catch (error) {
      // ❗ Never break UX بسبب tracking failure
      console.error('Reading progress update error:', error);
    }
  }

  /**
   * Get continue reading list
   */
  async getContinueReading(userId: string, limit = 10) {
    const progressList = await this.prisma.readingProgress.findMany({
      where: { userId },
      orderBy: {
        updatedAt: 'desc',
      },
      take: limit,
      include: {
        book: {
          select: {
            id: true,
            title: true,
            coverImage: true,
            author: true,
            totalPages: true,
            totalChapters: true,
          },
        },
      },
    });

    // Optional: add progress percentage for frontend
    return progressList.map((item) => {
      const totalPages = item.book.totalPages || 0;
      const progressPercent =
        totalPages && item.lastPage
          ? Math.min((item.lastPage / totalPages) * 100, 100)
          : 0;

      return {
        book: item.book,
        lastPage: item.lastPage,
        lastChapter: item.lastChapter,
        progressPercent,
        updatedAt: item.updatedAt,
      };
    });
  }

  /**
   * Get single book progress (useful when opening book)
   */
  async getBookProgress(userId: string, bookId: string) {
    return this.prisma.readingProgress.findUnique({
      where: {
        userId_bookId: {
          userId,
          bookId,
        },
      },
      select: {
        lastPage: true,
        lastChapter: true,
        updatedAt: true,
      },
    });
  }

  /**
   * Clear progress (optional feature)
   */
  async clearProgress(userId: string, bookId: string) {
    return this.prisma.readingProgress.delete({
      where: {
        userId_bookId: {
          userId,
          bookId,
        },
      },
    });
  }
}
