import {
  Controller,
  Post,
  Get,
  Patch,
  Body,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('appointments')
@UseGuards(JwtAuthGuard)
export class AppointmentsController {
  constructor(private readonly service: AppointmentsService) {}

  @Post()
  create(@Req() req, @Body() dto: any) {
    return this.service.create(req.user.id, dto);
  }

  @Get('patient')
  findByPatient(@Req() req) {
    return this.service.findByPatient(req.user.id);
  }

  @Get('doctor')
  findByDoctor(@Req() req) {
    return this.service.findByDoctor(req.user.id);
  }

  @Patch(':id/status')
  updateStatus(
    @Req() req,
    @Param('id') id: string,
    @Body()
    dto: {
      status: 'APPROVED' | 'DECLINED' | 'DONE';
      doctorNotes?: string;
    },
  ) {
    return this.service.updateStatusByDoctor(
      req.user.id,
      Number(id),
      dto,
    );
  }
}
