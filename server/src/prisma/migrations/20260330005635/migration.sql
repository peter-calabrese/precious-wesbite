/*
  Warnings:

  - You are about to drop the column `createdAt` on the `metadata` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `photos` table. All the data in the column will be lost.
  - You are about to drop the column `imageTaken` on the `photos` table. All the data in the column will be lost.
  - You are about to drop the column `imageUrl` on the `photos` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "metadata" DROP COLUMN "createdAt",
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "photos" DROP COLUMN "createdAt",
DROP COLUMN "imageTaken",
DROP COLUMN "imageUrl",
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "image_taken" TIMESTAMP(3),
ADD COLUMN     "image_url" TEXT;
