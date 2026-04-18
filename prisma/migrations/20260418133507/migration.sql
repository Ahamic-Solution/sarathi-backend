/*
  Warnings:

  - You are about to drop the column `isResetCodeVerified` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `resetCode` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `resetCodeExpireAt` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `verifyCode` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `verifyCodeExpireAt` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "isResetCodeVerified",
DROP COLUMN "resetCode",
DROP COLUMN "resetCodeExpireAt",
DROP COLUMN "verifyCode",
DROP COLUMN "verifyCodeExpireAt";
