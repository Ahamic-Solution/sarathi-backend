import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class EkadashiService {
  constructor(private prisma: PrismaService) {}

  // CREATE
  async create(contentManagerId: string, dto: any) {
    const startDate = new Date(dto.startDateTime);

    const bangla = this.convertToBanglaDate(startDate);

    return this.prisma.ekadashi.create({
      data: {
        contentManagerId,
        ...dto,
        startDateTime: startDate,
        endDateTime: new Date(dto.endDateTime),
        year: startDate.getFullYear(),
        banglaDay: bangla.day,
        banglaMonth: bangla.month,
        banglaYear: bangla.year,
        banglaDateLabel: bangla.label,
      },
    });
  }

  // GET ALL
  async findAll(query: any) {
    const {
      search,
      fromDate,
      toDate,
      month,
      year,
      banglaDay,
      banglaMonth,
      banglaYear,
      paksha,
      type,
      isFeatured,
      page,
      limit,
      sortBy,
      sortOrder,
    } = query;

    const skip = (page - 1) * limit;

    const where: any = {
      ...(search && {
        name: { contains: search, mode: 'insensitive' },
      }),

      ...(fromDate || toDate
        ? {
            startDateTime: {
              ...(fromDate && { gte: fromDate }),
              ...(toDate && { lte: toDate }),
            },
          }
        : {}),

      ...(month && {
        startDateTime: {
          gte: new Date(year ?? new Date().getFullYear(), month - 1, 1),
          lt: new Date(year ?? new Date().getFullYear(), month, 1),
        },
      }),

      ...(year && !month && { year }),

      ...(banglaDay && { banglaDay }),
      ...(banglaMonth && { banglaMonth }),
      ...(banglaYear && { banglaYear }),

      ...(paksha && { paksha }),
      ...(type && { type }),
      ...(isFeatured !== undefined && { isFeatured }),
    };

    const [data, total] = await this.prisma.$transaction([
      this.prisma.ekadashi.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
        select: {
          id: true,
          name: true,
          startDateTime: true,
          banglaDateLabel: true,
          deity: true,
          imageUrl: true,
        },
      }),
      this.prisma.ekadashi.count({ where }),
    ]);

    return {
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
      data,
    };
  }

  // GET ONE
  async findOne(id: string) {
    const data = await this.prisma.ekadashi.findUnique({ where: { id } });

    if (!data) throw new NotFoundException('Ekadashi not found');

    return data;
  }

  // GET MY
  async getMy(contentManagerId: string, query: any) {
    return this.findAll({
      ...query,
      contentManagerId,
    });
  }

  // UPDATE
  async update(contentManagerId: string, id: string, dto: any) {
    await this.ensureExists(contentManagerId, id);

    return this.prisma.ekadashi.update({
      where: { id },
      data: dto,
    });
  }

  // DELETE
  async remove(contentManagerId: string, id: string) {
    await this.ensureExists(contentManagerId, id);

    return this.prisma.ekadashi.delete({
      where: { id },
    });
  }

  private async ensureExists(contentManagerId: string, id: string) {
    const exists = await this.prisma.ekadashi.findFirst({
      where: { id, contentManagerId },
    });

    if (!exists) throw new NotFoundException('Ekadashi not found');
  }

  private convertToBanglaDate(date: Date) {
    const normalize = (d: Date) =>
      new Date(d.getFullYear(), d.getMonth(), d.getDate());

    const inputDate = normalize(date);

    const engYear = inputDate.getFullYear();
    const engMonth = inputDate.getMonth() + 1;
    const engDay = inputDate.getDate();

    const banglaMonths = [
      { value: 'BOISHAKH', label: 'বৈশাখ' },
      { value: 'JOISHTHO', label: 'জ্যৈষ্ঠ' },
      { value: 'ASHAR', label: 'আষাঢ়' },
      { value: 'SRABON', label: 'শ্রাবণ' },
      { value: 'BHADRO', label: 'ভাদ্র' },
      { value: 'ASHWIN', label: 'আশ্বিন' },
      { value: 'KARTIK', label: 'কার্তিক' },
      { value: 'OGROHAYON', label: 'অগ্রহায়ণ' },
      { value: 'POUSH', label: 'পৌষ' },
      { value: 'MAGH', label: 'মাঘ' },
      { value: 'FALGUN', label: 'ফাল্গুন' },
      { value: 'CHOITRO', label: 'চৈত্র' },
    ];

    const monthDays = [31, 31, 31, 31, 31, 30, 30, 30, 30, 30, 29, 30];

    const isLeap =
      (engYear % 4 === 0 && engYear % 100 !== 0) || engYear % 400 === 0;

    if (isLeap) {
      monthDays[10] = 30;
    }

    let banglaYear = engYear - 593;

    if (engMonth < 4 || (engMonth === 4 && engDay < 14)) {
      banglaYear -= 1;
    }

    let start = new Date(engYear, 3, 14);

    if (inputDate < start) {
      start = new Date(engYear - 1, 3, 14);
    }

    const diffDays = Math.max(
      0,
      Math.floor(
        (inputDate.getTime() - start.getTime()) / (1000 * 60 * 60 * 24),
      ),
    );

    let remainingDays = diffDays;
    let monthIndex = 0;

    while (
      monthIndex < monthDays.length &&
      remainingDays >= monthDays[monthIndex]
    ) {
      remainingDays -= monthDays[monthIndex];
      monthIndex++;
    }

    const banglaDay = remainingDays + 1;
    const banglaMonth = banglaMonths[monthIndex];

    return {
      day: banglaDay,
      month: banglaMonth.value,
      monthLabel: banglaMonth.label,
      year: banglaYear,
      label: `${this.toBanglaNumber(banglaDay)} ${banglaMonth.label} ${this.toBanglaNumber(banglaYear)}`,
    };
  }

  private toBanglaNumber(num: number): string {
    const digits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

    return num
      .toString()
      .split('')
      .map((d) => digits[Number(d)])
      .join('');
  }
}
