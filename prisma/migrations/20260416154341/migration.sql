/*
  Warnings:

  - You are about to drop the column `codeExpireIn` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `isResetVerified` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "codeExpireIn",
DROP COLUMN "isResetVerified",
ADD COLUMN     "isResetCodeVerified" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "lastLoginAt" TIMESTAMP(3),
ADD COLUMN     "refreshTokenHash" TEXT,
ADD COLUMN     "resetCodeExpireAt" TIMESTAMP(3),
ADD COLUMN     "verifyCodeExpireAt" TIMESTAMP(3),
ALTER COLUMN "resetCode" SET DATA TYPE TEXT,
ALTER COLUMN "verifyCode" SET DATA TYPE TEXT;
