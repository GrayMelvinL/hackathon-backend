import {
  Injectable,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePrescriptionDto } from './dto/create-prescription.dto';

@Injectable()
export class PrescriptionService {
  constructor(private prisma: PrismaService) {}

  async create(doctorUserId: number, dto: CreatePrescriptionDto) {
    const doctor = await this.prisma.doctor.findUnique({
      where: { userId: doctorUserId },
    });

    if (!doctor) {
      throw new ForbiddenException('Doctor tidak ditemukan');
    }

    const appointment = await this.prisma.appointment.findUnique({
      where: { id: dto.appointmentId },
      include: { prescription: true },
    });

    if (!appointment) {
      throw new BadRequestException('Appointment tidak ditemukan');
    }

    if (appointment.doctorId !== doctor.id) {
      throw new ForbiddenException('Bukan appointment Anda');
    }

    if (appointment.status !== 'DONE') {
      throw new BadRequestException(
        'Prescription hanya bisa dibuat jika appointment DONE',
      );
    }

    if (appointment.prescription) {
      throw new BadRequestException('Prescription sudah ada');
    }

    return this.prisma.prescription.create({
      data: {
        appointmentId: appointment.id,
        doctorId: doctor.id,
        details: {
          create: dto.details,
        },
      },
      include: {
        details: true,
        appointment: {
          include: { patient: true },
        },
      },
    });
  }

  async findByDoctor(userId: number) {
    const doctor = await this.prisma.doctor.findUnique({
      where: { userId },
    });

    if (!doctor) {
      throw new ForbiddenException('Doctor tidak ditemukan');
    }

    return this.prisma.prescription.findMany({
      where: { doctorId: doctor.id },
      include: {
        details: true,
        appointment: {
          include: { patient: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByPatient(userId: number) {
    const patient = await this.prisma.patient.findUnique({
      where: { userId },
    });

    if (!patient) {
      throw new ForbiddenException('Patient tidak ditemukan');
    }

    return this.prisma.prescription.findMany({
      where: {
        appointment: { patientId: patient.id },
      },
      include: {
        details: true,
        doctor: true,
        appointment: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}
