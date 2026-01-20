import {
  Controller,
  Post,
  Get,
  Body,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PrescriptionService } from './prescription.service';
import { CreatePrescriptionDto } from './dto/create-prescription.dto';

@Controller('prescriptions')
@UseGuards(JwtAuthGuard)
export class PrescriptionController {
  constructor(private service: PrescriptionService) {}

  @Post()
  create(@Req() req, @Body() dto: CreatePrescriptionDto) {
    return this.service.create(req.user.id, dto);
  }

  @Get('doctor')
  findByDoctor(@Req() req) {
    return this.service.findByDoctor(req.user.id);
  }

  @Get('patient')
  findByPatient(@Req() req) {
    return this.service.findByPatient(req.user.id);
  }
}
