/*
  Warnings:

  - You are about to drop the column `certifications` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `incoterms` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `moq` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `originCountry` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `packaging` on the `Product` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Lead" ALTER COLUMN "email" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Product" DROP COLUMN "certifications",
DROP COLUMN "incoterms",
DROP COLUMN "moq",
DROP COLUMN "originCountry",
DROP COLUMN "packaging",
ADD COLUMN     "certifications_ar" TEXT[],
ADD COLUMN     "certifications_en" TEXT[],
ADD COLUMN     "certifications_ru" TEXT[],
ADD COLUMN     "certifications_uk" TEXT[],
ADD COLUMN     "incoterms_ar" TEXT[],
ADD COLUMN     "incoterms_en" TEXT[],
ADD COLUMN     "incoterms_ru" TEXT[],
ADD COLUMN     "incoterms_uk" TEXT[],
ADD COLUMN     "moq_ar" TEXT,
ADD COLUMN     "moq_en" TEXT,
ADD COLUMN     "moq_ru" TEXT,
ADD COLUMN     "moq_uk" TEXT,
ADD COLUMN     "origin_ar" TEXT,
ADD COLUMN     "origin_en" TEXT,
ADD COLUMN     "origin_ru" TEXT,
ADD COLUMN     "origin_uk" TEXT,
ADD COLUMN     "packaging_ar" TEXT,
ADD COLUMN     "packaging_en" TEXT,
ADD COLUMN     "packaging_ru" TEXT,
ADD COLUMN     "packaging_uk" TEXT;

-- CreateTable
CREATE TABLE "Settings" (
    "id" TEXT NOT NULL DEFAULT 'main',
    "logoUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Settings_pkey" PRIMARY KEY ("id")
);
