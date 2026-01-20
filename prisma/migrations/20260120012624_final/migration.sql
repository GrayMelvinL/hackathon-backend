/*
  Warnings:

  - You are about to drop the column `note` on the `PrescriptionDetail` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[email]` on the table `Patient` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `duration` to the `PrescriptionDetail` table without a default value. This is not possible if the table is not empty.
  - Added the required column `frequency` to the `PrescriptionDetail` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Prescription" ADD COLUMN     "notes" TEXT;

-- AlterTable
ALTER TABLE "PrescriptionDetail" DROP COLUMN "note",
ADD COLUMN     "duration" TEXT NOT NULL,
ADD COLUMN     "frequency" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Patient_email_key" ON "Patient"("email");
