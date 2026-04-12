/*
  Warnings:

  - You are about to drop the `Product` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[userId]` on the table `NormalUser` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `userId` to the `NormalUser` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "NormalUser" ADD COLUMN     "userId" TEXT NOT NULL;

-- DropTable
DROP TABLE "Product";

-- CreateIndex
CREATE UNIQUE INDEX "NormalUser_userId_key" ON "NormalUser"("userId");

-- AddForeignKey
ALTER TABLE "NormalUser" ADD CONSTRAINT "NormalUser_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
