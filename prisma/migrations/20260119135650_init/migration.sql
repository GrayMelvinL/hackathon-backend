/*
  Warnings:

  - You are about to drop the column `notes` on the `PrescriptionDetail` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Prescription" ADD COLUMN     "notes" TEXT;

-- AlterTable
ALTER TABLE "PrescriptionDetail" DROP COLUMN "notes",
ADD COLUMN     "note" TEXT;
