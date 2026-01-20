/*
  Warnings:

  - You are about to drop the column `notes` on the `Appointment` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[appointmentId]` on the table `Prescription` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "Doctor_email_key";

-- DropIndex
DROP INDEX "Patient_email_key";

-- AlterTable
ALTER TABLE "Appointment" DROP COLUMN "notes";

-- CreateIndex
CREATE UNIQUE INDEX "Prescription_appointmentId_key" ON "Prescription"("appointmentId");
