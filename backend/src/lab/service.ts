import prisma from '../db';
import { LabTest } from '@prisma/client';

export class LabService {
  async orderTest(patientId: string, testName: string): Promise<LabTest> {
    return prisma.labTest.create({
      data: {
        patientId,
        testName,
        status: 'ORDERED',
      },
    });
  }

  async updateResult(id: string, result: string): Promise<LabTest> {
    return prisma.labTest.update({
      where: { id },
      data: {
        result,
        status: 'RESULT_READY',
        completedAt: new Date(),
      },
    });
  }

  async getPatientLabResults(patientId: string): Promise<LabTest[]> {
    return prisma.labTest.findMany({
      where: { patientId },
      orderBy: { orderedAt: 'desc' },
    });
  }
}

export const labService = new LabService();
