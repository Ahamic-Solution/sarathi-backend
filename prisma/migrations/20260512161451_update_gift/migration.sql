-- CreateEnum
CREATE TYPE "GiftStatus" AS ENUM ('AVAILABLE', 'UNAVAILABLE', 'OUT_OF_STOCK', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "GiftRedemptionStatus" AS ENUM ('PENDING', 'PROCESSING', 'DISPATCHED', 'DELIVERED', 'CANCELLED');

-- AlterEnum
ALTER TYPE "CategoryType" ADD VALUE 'GIFT';

-- CreateTable
CREATE TABLE "gifts" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "nameBn" TEXT NOT NULL,
    "categoryId" UUID NOT NULL,
    "imageUrl" TEXT,
    "pointsRequired" INTEGER NOT NULL,
    "stock" INTEGER NOT NULL DEFAULT 0,
    "status" "GiftStatus" NOT NULL DEFAULT 'AVAILABLE',
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "gifts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "gift_redemptions" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "giftId" UUID NOT NULL,
    "pointsSpent" INTEGER NOT NULL,
    "status" "GiftRedemptionStatus" NOT NULL DEFAULT 'PENDING',
    "deliveryFirstName" TEXT,
    "deliveryLastName" TEXT,
    "deliveryAddress" TEXT,
    "deliveryThana" TEXT,
    "deliveryDistrict" TEXT,
    "deliveryPhone" TEXT,
    "deliveryEmail" TEXT,
    "deliveryComment" TEXT,
    "note" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "gift_redemptions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "gift_redemptions_userId_idx" ON "gift_redemptions"("userId");

-- CreateIndex
CREATE INDEX "gift_redemptions_giftId_idx" ON "gift_redemptions"("giftId");

-- AddForeignKey
ALTER TABLE "gifts" ADD CONSTRAINT "gifts_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gift_redemptions" ADD CONSTRAINT "gift_redemptions_userId_fkey" FOREIGN KEY ("userId") REFERENCES "normal_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gift_redemptions" ADD CONSTRAINT "gift_redemptions_giftId_fkey" FOREIGN KEY ("giftId") REFERENCES "gifts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
