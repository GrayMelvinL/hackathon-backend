import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';
import { DoctorEntity } from './entities/doctor.entity';

@Injectable()
export class DoctorsService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.doctor.findMany({
      include: { user: true },
    });
  }

  findOne(id: number) {
    return this.prisma.doctor.findUnique({
      where: { id },
      include: { user: true },
    });
  }
}
