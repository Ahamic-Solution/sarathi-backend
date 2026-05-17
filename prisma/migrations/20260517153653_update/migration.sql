/*
  Warnings:

  - Made the column `deliveryFirstName` on table `gift_redemptions` required. This step will fail if there are existing NULL values in that column.
  - Made the column `deliveryLastName` on table `gift_redemptions` required. This step will fail if there are existing NULL values in that column.
  - Made the column `deliveryAddress` on table `gift_redemptions` required. This step will fail if there are existing NULL values in that column.
  - Made the column `deliveryThana` on table `gift_redemptions` required. This step will fail if there are existing NULL values in that column.
  - Made the column `deliveryDistrict` on table `gift_redemptions` required. This step will fail if there are existing NULL values in that column.
  - Made the column `deliveryPhone` on table `gift_redemptions` required. This step will fail if there are existing NULL values in that column.
  - Made the column `deliveryEmail` on table `gift_redemptions` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterEnum
ALTER TYPE "Gender" ADD VALUE 'Other';

-- AlterTable
ALTER TABLE "gift_redemptions" ALTER COLUMN "deliveryFirstName" SET NOT NULL,
ALTER COLUMN "deliveryLastName" SET NOT NULL,
ALTER COLUMN "deliveryAddress" SET NOT NULL,
ALTER COLUMN "deliveryThana" SET NOT NULL,
ALTER COLUMN "deliveryDistrict" SET NOT NULL,
ALTER COLUMN "deliveryPhone" SET NOT NULL,
ALTER COLUMN "deliveryEmail" SET NOT NULL;
