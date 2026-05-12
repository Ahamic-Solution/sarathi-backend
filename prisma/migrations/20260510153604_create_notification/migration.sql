/*
  Warnings:

  - You are about to drop the `notificaitons` table. If the table is not empty, all the data it contains will be lost.
  - Changed the type of `banglaMonth` on the `ekadashis` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `hinduMonth` on the `ekadashis` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "HinduMonth" AS ENUM ('CHAITRA', 'VAISHAKHA', 'JYESHTHA', 'ASHADHA', 'SHRAVANA', 'BHADRA', 'ASHWIN', 'KARTIKA', 'AGRAHAYANA', 'POUSH', 'MAGHA', 'PHALGUNA');

-- CreateEnum
CREATE TYPE "BanglaMonth" AS ENUM ('BOISHAKH', 'JOISHTHO', 'ASHAR', 'SRABON', 'BHADRO', 'ASHWIN', 'KARTIK', 'OGROHAYON', 'POUSH', 'MAGH', 'FALGUN', 'CHOITRO');

-- CreateEnum
CREATE TYPE "NotificationType" AS ENUM ('EKADASHI_REMINDER', 'PARANA_REMINDER', 'STREAK_UPDATE', 'DAILY_QUOTE', 'SYSTEM', 'BOOKMARK');

-- CreateEnum
CREATE TYPE "NotificationEntityType" AS ENUM ('EKADASHI', 'BOOK', 'TEMPLE', 'USER', 'CATEGORY', 'CONTENT_MANAGER', 'ADMIN', 'SUPPORT_MANAGER');

-- CreateEnum
CREATE TYPE "NotificationAction" AS ENUM ('VIEW', 'LIST', 'TOGGLE', 'NAVIGATE', 'DISMISS', 'CREATE');

-- AlterTable
ALTER TABLE "ekadashis" DROP COLUMN "banglaMonth",
ADD COLUMN     "banglaMonth" "BanglaMonth" NOT NULL,
DROP COLUMN "hinduMonth",
ADD COLUMN     "hinduMonth" "HinduMonth" NOT NULL;

-- DropTable
DROP TABLE "notificaitons";

-- CreateTable
CREATE TABLE "notifications" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "type" "NotificationType" NOT NULL,
    "entity" "NotificationEntityType" NOT NULL,
    "entityId" TEXT,
    "action" "NotificationAction" NOT NULL,
    "scheduledAt" TIMESTAMP(3),
    "sentAt" TIMESTAMP(3),
    "isRead" BOOLEAN NOT NULL DEFAULT false,
    "readAt" TIMESTAMP(3),
    "metadata" JSONB,
    "expiresAt" TIMESTAMP(3),
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "eventId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "notifications_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "notifications_eventId_key" ON "notifications"("eventId");

-- CreateIndex
CREATE INDEX "notifications_userId_isRead_idx" ON "notifications"("userId", "isRead");

-- CreateIndex
CREATE INDEX "notifications_userId_createdAt_idx" ON "notifications"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "notifications_entity_entityId_idx" ON "notifications"("entity", "entityId");

-- CreateIndex
CREATE INDEX "notifications_type_idx" ON "notifications"("type");

-- CreateIndex
CREATE INDEX "ekadashis_banglaMonth_banglaYear_idx" ON "ekadashis"("banglaMonth", "banglaYear");
