-- CreateTable
CREATE TABLE "Uploads" (
    "id" SERIAL NOT NULL,
    "teamId" INTEGER NOT NULL,
    "url" TEXT NOT NULL,
    "mimeType" TEXT NOT NULL,
    "size" INTEGER NOT NULL,
    "filename" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Uploads_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Uploads_teamId_idx" ON "Uploads"("teamId");

-- AddForeignKey
ALTER TABLE "Uploads" ADD CONSTRAINT "Uploads_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Team"("id") ON DELETE CASCADE ON UPDATE CASCADE;
