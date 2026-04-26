-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('USER', 'SUPPORT_MANAGER', 'CONTENT_MANAGER', 'ADMIN', 'SUPER_ADMIN');

-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('Male', 'Female');

-- CreateEnum
CREATE TYPE "CategoryType" AS ENUM ('TEMPLE', 'MANTRA', 'EKADASHI', 'YOGA', 'EVENT', 'BOOK');

-- CreateEnum
CREATE TYPE "Paksha" AS ENUM ('SHUKLA', 'KRISHNA');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "isBlocked" BOOLEAN NOT NULL DEFAULT false,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "isVerified" BOOLEAN NOT NULL DEFAULT false,
    "password" TEXT NOT NULL,
    "passwordChangedAt" TIMESTAMP(3),
    "profileId" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "role" "UserRole" NOT NULL,
    "lastLoginAt" TIMESTAMP(3),
    "refreshTokenHash" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "normal_users" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "bio" TEXT DEFAULT '',
    "email" TEXT NOT NULL,
    "age" INTEGER NOT NULL,
    "gender" "Gender",
    "profile_image" TEXT DEFAULT '',
    "address" TEXT DEFAULT '',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" TEXT NOT NULL,
    "phone" TEXT DEFAULT '',

    CONSTRAINT "normal_users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "super_admins" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "profle_image" TEXT DEFAULT '',
    "phone" TEXT DEFAULT '',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" TEXT NOT NULL,

    CONSTRAINT "super_admins_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "admins" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "profle_image" TEXT DEFAULT '',
    "phone" TEXT DEFAULT '',
    "age" INTEGER,
    "Gender" "Gender",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" TEXT NOT NULL,

    CONSTRAINT "admins_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "content_managers" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "profile_image" TEXT DEFAULT '',
    "phone" TEXT DEFAULT '',
    "age" INTEGER,
    "gender" "Gender",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" TEXT NOT NULL,

    CONSTRAINT "content_managers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "support_managers" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "profile_image" TEXT DEFAULT '',
    "phone" TEXT DEFAULT '',
    "age" INTEGER,
    "gender" "Gender",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" TEXT NOT NULL,

    CONSTRAINT "support_managers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "categories" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "type" "CategoryType" NOT NULL,
    "icon" TEXT,
    "description" TEXT,
    "parentId" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "temples" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "history" TEXT,
    "rules" TEXT,
    "benefits" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "categoryId" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "adminId" UUID,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "address" TEXT NOT NULL,
    "city" TEXT,
    "district" TEXT,
    "phone" TEXT,
    "website" TEXT,
    "cover_image" TEXT,
    "images" TEXT[],
    "isVerified" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "temples_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "books" (
    "id" TEXT NOT NULL,
    "contentManagerId" UUID NOT NULL,
    "categoryId" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "author" TEXT NOT NULL,
    "translator" TEXT DEFAULT '',
    "totalChapters" INTEGER,
    "totalPages" INTEGER,
    "language" TEXT,
    "edition" TEXT,
    "publishedAt" TIMESTAMP(3),
    "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "description" TEXT,
    "coverImage" TEXT,
    "pdfUrl" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "books_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ekadashis" (
    "id" TEXT NOT NULL,
    "contentManagerId" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "startDateTime" TIMESTAMP(3) NOT NULL,
    "endDateTime" TIMESTAMP(3) NOT NULL,
    "banglaDay" INTEGER NOT NULL,
    "banglaMonth" TEXT NOT NULL,
    "banglaYear" INTEGER NOT NULL,
    "banglaDateLabel" TEXT,
    "paksha" "Paksha" NOT NULL,
    "type" TEXT,
    "hinduMonth" TEXT NOT NULL,
    "year" INTEGER,
    "deity" TEXT,
    "allowedFoods" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "avoidFoods" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "pujaSteps" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "mantras" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "fastingRules" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "spiritualBenefits" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "history" TEXT,
    "description" TEXT,
    "imageUrl" TEXT,
    "paranaTime" TIMESTAMP(3),
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ekadashis_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "notificaitons" (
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

    CONSTRAINT "notificaitons_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE INDEX "users_isActive_idx" ON "users"("isActive");

-- CreateIndex
CREATE UNIQUE INDEX "normal_users_email_key" ON "normal_users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "normal_users_userId_key" ON "normal_users"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "super_admins_userId_key" ON "super_admins"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "admins_userId_key" ON "admins"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "content_managers_userId_key" ON "content_managers"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "support_managers_userId_key" ON "support_managers"("userId");

-- CreateIndex
CREATE INDEX "temples_categoryId_idx" ON "temples"("categoryId");

-- CreateIndex
CREATE INDEX "books_categoryId_idx" ON "books"("categoryId");

-- CreateIndex
CREATE INDEX "ekadashis_startDateTime_endDateTime_idx" ON "ekadashis"("startDateTime", "endDateTime");

-- CreateIndex
CREATE INDEX "ekadashis_banglaMonth_banglaYear_idx" ON "ekadashis"("banglaMonth", "banglaYear");

-- CreateIndex
CREATE UNIQUE INDEX "notificaitons_eventId_key" ON "notificaitons"("eventId");

-- CreateIndex
CREATE INDEX "notificaitons_userId_isRead_idx" ON "notificaitons"("userId", "isRead");

-- CreateIndex
CREATE INDEX "notificaitons_userId_createdAt_idx" ON "notificaitons"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "notificaitons_entity_entityId_idx" ON "notificaitons"("entity", "entityId");

-- CreateIndex
CREATE INDEX "notificaitons_type_idx" ON "notificaitons"("type");

-- AddForeignKey
ALTER TABLE "normal_users" ADD CONSTRAINT "normal_users_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "super_admins" ADD CONSTRAINT "super_admins_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "admins" ADD CONSTRAINT "admins_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "content_managers" ADD CONSTRAINT "content_managers_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "support_managers" ADD CONSTRAINT "support_managers_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "temples" ADD CONSTRAINT "temples_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "temples" ADD CONSTRAINT "temples_userId_fkey" FOREIGN KEY ("userId") REFERENCES "normal_users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "temples" ADD CONSTRAINT "temples_adminId_fkey" FOREIGN KEY ("adminId") REFERENCES "admins"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "books" ADD CONSTRAINT "books_contentManagerId_fkey" FOREIGN KEY ("contentManagerId") REFERENCES "content_managers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "books" ADD CONSTRAINT "books_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ekadashis" ADD CONSTRAINT "ekadashis_contentManagerId_fkey" FOREIGN KEY ("contentManagerId") REFERENCES "content_managers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
