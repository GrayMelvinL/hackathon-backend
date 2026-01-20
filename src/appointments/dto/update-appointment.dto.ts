export class UpdateAppointmentDto {
  status?: 'PENDING' | 'APPROVED' | 'REJECTED' | 'DONE';
  doctorNotes?: string;
}
