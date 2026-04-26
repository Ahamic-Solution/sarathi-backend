/*
  Warnings:

  - The `benefits` column on the `temple` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "temple" DROP COLUMN "benefits",
ADD COLUMN     "benefits" TEXT[] DEFAULT ARRAY[]::TEXT[];
