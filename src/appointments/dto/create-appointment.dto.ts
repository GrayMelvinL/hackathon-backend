import { IsInt, IsString, IsOptional, IsDateString } from 'class-validator';

export class CreateAppointmentDto {
  @IsInt()
  doctorId: number;

  @IsDateString()
  schedule: string;

  @IsOptional()
  @IsString()
  note?: string;
}
