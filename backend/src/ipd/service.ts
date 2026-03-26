import prisma from '../db';

export class IPDService {
  async getWards() {
    return prisma.ward.findMany({
      include: { beds: true },
    });
  }

  async getAvailableBeds() {
    return prisma.bed.findMany({
      where: { status: 'AVAILABLE' },
      include: { ward: true },
    });
  }

  async admitPatient(patientId: string, bedId: string) {
    return prisma.$transaction(async (tx) => {
      // Update bed status
      await tx.bed.update({
        where: { id: bedId },
        data: { status: 'OCCUPIED' },
      });

      // Create IPD visit
      return tx.visit.create({
        data: {
          patientId,
          bedId,
          type: 'IPD',
        },
      });
    });
  }

  async dischargePatient(visitId: string, bedId: string) {
    return prisma.$transaction(async (tx) => {
      await tx.bed.update({
        where: { id: bedId },
        data: { status: 'AVAILABLE' },
      });

      return tx.visit.update({
        where: { id: visitId },
        data: { treatmentPlan: 'DISCHARGED' }, // Simplified
      });
    });
  }
}

export const ipdService = new IPDService();
