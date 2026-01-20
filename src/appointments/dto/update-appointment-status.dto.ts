import { IsString } from 'class-validator';

export class UpdateAppointmentStatusDto {
  @IsString()
  status: 'PENDING' | 'APPROVED' | 'DONE' | 'CANCELLED';
}
