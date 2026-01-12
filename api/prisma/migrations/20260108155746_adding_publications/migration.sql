-- CreateEnum
CREATE TYPE "PublicationType" AS ENUM ('POST', 'PAGE');

-- CreateEnum
CREATE TYPE "PublicationCategoryType" AS ENUM ('POST', 'PAGE');

-- CreateTable
CREATE TABLE "PublicationCategory" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "type" "PublicationCategoryType" NOT NULL,
    "teamId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PublicationCategory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Publication" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "type" "PublicationType" NOT NULL,
    "categoryId" INTEGER NOT NULL,
    "teamId" INTEGER,
    "parentId" INTEGER,
    "published" BOOLEAN NOT NULL,
    "publishedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Publication_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PublicationCategory_slug_type_teamId_key" ON "PublicationCategory"("slug", "type", "teamId");

-- CreateIndex
CREATE UNIQUE INDEX "Publication_slug_key" ON "Publication"("slug");

-- CreateIndex
CREATE INDEX "Publication_type_idx" ON "Publication"("type");

-- CreateIndex
CREATE UNIQUE INDEX "Publication_slug_teamId_key" ON "Publication"("slug", "teamId");

-- AddForeignKey
ALTER TABLE "PublicationCategory" ADD CONSTRAINT "PublicationCategory_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Team"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Publication" ADD CONSTRAINT "Publication_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "PublicationCategory"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Publication" ADD CONSTRAINT "Publication_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Team"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Publication" ADD CONSTRAINT "Publication_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "Publication"("id") ON DELETE SET NULL ON UPDATE CASCADE;
