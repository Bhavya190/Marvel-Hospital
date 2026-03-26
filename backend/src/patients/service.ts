import prisma from '../db';
import { Patient } from '@prisma/client';

export class PatientsService {
  async create(data: any): Promise<Patient> {
    const { dob, ...rest } = data;
    return prisma.patient.create({
      data: {
        ...rest,
        dob: new Date(dob),
        mrn: `MRN-${Date.now()}`, // Simple MRN generation
      },
    });
  }

  async findAll(): Promise<Patient[]> {
    return prisma.patient.findMany({
      include: {
        gynaeHistory: true,
      },
    });
  }

  async findOne(id: string): Promise<Patient | null> {
    return prisma.patient.findUnique({
      where: { id },
      include: {
        gynaeHistory: true,
        appointments: true,
        visits: true,
        labTests: true,
        invoices: true,
      },
    });
  }

  async update(id: string, data: any): Promise<Patient> {
    return prisma.patient.update({
      where: { id },
      data,
    });
  }
}

export const patientsService = new PatientsService();
