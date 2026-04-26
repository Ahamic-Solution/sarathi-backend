-- AlterTable
ALTER TABLE "book" ADD COLUMN     "edition" TEXT,
ADD COLUMN     "language" TEXT,
ADD COLUMN     "publishedAt" TIMESTAMP(3),
ADD COLUMN     "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "totalChapters" INTEGER,
ADD COLUMN     "totalPages" INTEGER,
ADD COLUMN     "translator" TEXT DEFAULT '';
