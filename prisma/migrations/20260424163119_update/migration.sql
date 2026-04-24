-- DropForeignKey
ALTER TABLE "temple" DROP CONSTRAINT "temple_adminId_fkey";

-- AlterTable
ALTER TABLE "temple" ALTER COLUMN "adminId" DROP NOT NULL;

-- CreateTable
CREATE TABLE "notificaiton" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "entity" TEXT NOT NULL,
    "entityId" TEXT,
    "action" TEXT NOT NULL,
    "isRead" BOOLEAN NOT NULL DEFAULT false,
    "readAt" TIMESTAMP(3),
    "metadata" JSONB,
    "expiresAt" TIMESTAMP(3),
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "eventId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "notificaiton_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "notificaiton_eventId_key" ON "notificaiton"("eventId");

-- CreateIndex
CREATE INDEX "notificaiton_userId_isRead_idx" ON "notificaiton"("userId", "isRead");

-- CreateIndex
CREATE INDEX "notificaiton_userId_createdAt_idx" ON "notificaiton"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "notificaiton_entity_entityId_idx" ON "notificaiton"("entity", "entityId");

-- CreateIndex
CREATE INDEX "notificaiton_type_idx" ON "notificaiton"("type");

-- AddForeignKey
ALTER TABLE "temple" ADD CONSTRAINT "temple_adminId_fkey" FOREIGN KEY ("adminId") REFERENCES "admin"("id") ON DELETE SET NULL ON UPDATE CASCADE;
