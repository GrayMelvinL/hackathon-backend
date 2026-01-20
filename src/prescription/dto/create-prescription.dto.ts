import {
  IsInt,
  IsArray,
  ValidateNested,
  IsString,
  IsOptional,
} from 'class-validator';
import { Type } from 'class-transformer';

class PrescriptionDetailDto {
  @IsString()
  medicine: string;

  @IsString()
  dosage: string;

  @IsOptional()
  @IsString()
  note?: string;
}

export class CreatePrescriptionDto {
  @IsInt()
  appointmentId: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PrescriptionDetailDto)
  details: PrescriptionDetailDto[];
}
