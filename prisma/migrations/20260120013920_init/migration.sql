/*
  Warnings:

  - You are about to drop the column `note` on the `Appointment` table. All the data in the column will be lost.
  - You are about to drop the column `notes` on the `Prescription` table. All the data in the column will be lost.
  - You are about to drop the column `duration` on the `PrescriptionDetail` table. All the data in the column will be lost.
  - You are about to drop the column `frequency` on the `PrescriptionDetail` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Prescription" DROP CONSTRAINT "Prescription_patientId_fkey";

-- AlterTable
ALTER TABLE "Appointment" DROP COLUMN "note",
ADD COLUMN     "doctorNotes" TEXT,
ADD COLUMN     "notes" TEXT,
ALTER COLUMN "status" DROP DEFAULT;

-- AlterTable
ALTER TABLE "Prescription" DROP COLUMN "notes",
ALTER COLUMN "patientId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "PrescriptionDetail" DROP COLUMN "duration",
DROP COLUMN "frequency",
ADD COLUMN     "note" TEXT;

-- AddForeignKey
ALTER TABLE "Prescription" ADD CONSTRAINT "Prescription_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE SET NULL ON UPDATE CASCADE;
