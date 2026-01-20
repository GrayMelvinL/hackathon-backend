import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AppointmentsService {
  constructor(private prisma: PrismaService) {}

  async create(
    userId: number,
    dto: {
      doctorId: number;
      schedule: string;
      patientNotes?: string;
    },
  ) {
    const patient = await this.prisma.patient.findUnique({
      where: { userId },
    });

    if (!patient) {
      throw new BadRequestException('Patient tidak ditemukan');
    }

    return this.prisma.appointment.create({
      data: {
        patientId: patient.id,
        doctorId: dto.doctorId,
        schedule: new Date(dto.schedule),
        patientNotes: dto.patientNotes,
        status: 'PENDING',
      },
      include: {
        doctor: true,
        patient: true,
      },
    });
  }

  async findByPatient(userId: number) {
    const patient = await this.prisma.patient.findUnique({
      where: { userId },
    });

    if (!patient) {
      throw new BadRequestException('Patient tidak ditemukan');
    }

    return this.prisma.appointment.findMany({
      where: { patientId: patient.id },
      orderBy: { schedule: 'desc' },
      include: {
        doctor: true,
        prescription: true,
      },
    });
  }

  async findByDoctor(userId: number) {
    const doctor = await this.prisma.doctor.findUnique({
      where: { userId },
    });

    if (!doctor) {
      throw new BadRequestException('Doctor tidak ditemukan');
    }

    return this.prisma.appointment.findMany({
      where: { doctorId: doctor.id },
      orderBy: { schedule: 'desc' },
      include: {
        patient: true,
        prescription: true,
      },
    });
  }

  async updateStatusByDoctor(
    userId: number,
    appointmentId: number,
    dto: {
      status: 'APPROVED' | 'DECLINED' | 'DONE';
      doctorNotes?: string;
    },
  ) {
    const doctor = await this.prisma.doctor.findUnique({
      where: { userId },
    });

    if (!doctor) {
      throw new BadRequestException('Doctor tidak ditemukan');
    }

    const appointment = await this.prisma.appointment.findUnique({
      where: { id: appointmentId },
    });

    if (!appointment || appointment.doctorId !== doctor.id) {
      throw new BadRequestException('Appointment tidak valid');
    }

    if (appointment.status === 'DECLINED') {
      throw new BadRequestException('Appointment sudah ditolak');
    }

    if (appointment.status === 'DONE') {
      throw new BadRequestException('Appointment sudah selesai');
    }

    return this.prisma.appointment.update({
      where: { id: appointmentId },
      data: {
        status: dto.status,
        doctorNotes: dto.doctorNotes,
      },
    });
  }
}
