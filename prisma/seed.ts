import { UserRole } from '@prisma/client';
import bcrypt from 'bcrypt';
import 'dotenv/config';
import { PrismaService } from '../src/prisma/prisma.service';
async function seed() {
  const prisma = new PrismaService();

  try {
    await prisma.$connect();

    const exists = await prisma.user.findFirst({
      where: { role: UserRole.SUPER_ADMIN },
    });

    if (exists) {
      console.log('Super admin already exists');
      return;
    }

    const email = process.env.SUPERADMIN_EMAIL!;
    const password = process.env.SUPERADMIN_PASSWORD!;
    console.log('nice to meet you', email, password);
    const hashedPassword = await bcrypt.hash(password, 12);

    await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          email,
          password: hashedPassword,
          role: UserRole.SUPER_ADMIN,
          isVerified: true,
        },
      });

      const superAdmin = await tx.superAdmin.create({
        data: {
          name: 'Super Admin',
          email,
          phone: '01700000000',
          userId: user.id,
        },
      });

      await tx.user.update({
        where: { id: user.id },
        data: { profileId: superAdmin.id },
      });
    });

    console.log('✅ Super admin created');
  } catch (err) {
    console.error(err);
  } finally {
    await prisma.$disconnect();
  }
}

seed();
