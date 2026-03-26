import prisma from '../db';
import { Appointment } from '@prisma/client';
import { emailService } from '../email/service';

export class AppointmentsService {
  async create(data: any): Promise<Appointment> {
    const appt = await prisma.appointment.create({
      data,
      include: { patient: true },
    });

    if (appt.patient.email) {
      await emailService.sendAppointmentConfirmation(appt.patient, appt);
    }

    return appt;
  }

  async findAll(): Promise<Appointment[]> {
    return prisma.appointment.findMany({
      include: {
        patient: true,
        doctor: true,
      },
    });
  }

  async updateStatus(id: string, status: any): Promise<Appointment> {
    return prisma.appointment.update({
      where: { id },
      data: { status },
    });
  }
}

export const appointmentsService = new AppointmentsService();
