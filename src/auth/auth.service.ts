import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string) {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new UnauthorizedException('Email tidak ditemukan');
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      throw new UnauthorizedException('Password salah');
    }

    const { password: _, ...safeUser } = user;
    return safeUser;
  }

  async login(email: string, password: string) {
    const user = await this.validateUser(email, password);

    const payload = {
      sub: user.id,      
      role: user.role,
    };

    return {
      access_token: this.jwtService.sign(payload),
      user,
    };
  }

  async registerPatient(dto: {
    name: string;
    email: string;
    password: string;
    phone: string;
    gender: string;
    birthDate: string;
    address: string;
  }) {
    const exists = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (exists) {
      throw new BadRequestException('Email sudah terdaftar');
    }

    const hashed = await bcrypt.hash(dto.password, 10);

    const user = await this.prisma.user.create({
      data: {
        name: dto.name,
        email: dto.email,
        password: hashed,
        role: 'patient',
      },
    });

    const patient = await this.prisma.patient.create({
      data: {
        name: dto.name,
        email: dto.email,
        phone: dto.phone,
        gender: dto.gender,
        birthDate: new Date(dto.birthDate),
        address: dto.address,
        userId: user.id,
      },
    });

    return { user, patient };
  }

  async registerDoctor(dto: {
    name: string;
    email: string;
    password: string;
    phone: string;
    specialization: string;
    licenseNumber: string;
    address: string;
  }) {
    const exists = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (exists) {
      throw new BadRequestException('Email sudah terdaftar');
    }

    const hashed = await bcrypt.hash(dto.password, 10);

    const user = await this.prisma.user.create({
      data: {
        name: dto.name,
        email: dto.email,
        password: hashed,
        role: 'doctor',
      },
    });

    const doctor = await this.prisma.doctor.create({
      data: {
        name: dto.name,
        email: dto.email,
        phone: dto.phone,
        specialization: dto.specialization,
        licenseNumber: dto.licenseNumber,
        address: dto.address,
        userId: user.id,
      },
    });

    return { user, doctor };
  }
}
