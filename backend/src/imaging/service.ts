import prisma from '../db';
import { LabTest } from '@prisma/client';

export class ImagingService {
  async orderImaging(patientId: string, testName: string) {
    return prisma.labTest.create({
      data: {
        patientId,
        testName,
        status: 'ORDERED',
      },
    });
  }

  async uploadResult(id: string, result: string) {
    return prisma.labTest.update({
      where: { id },
      data: {
        result,
        status: 'RESULT_READY',
        completedAt: new Date(),
      },
    });
  }
}

export const imagingService = new ImagingService();
