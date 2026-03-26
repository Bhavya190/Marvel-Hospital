import prisma from '../db';

export class GynaeService {
  async createOrUpdateProfile(patientId: string, data: any) {
    return prisma.gynaeProfile.upsert({
      where: { patientId },
      update: data,
      create: {
        ...data,
        patientId,
      },
    });
  }

  async getProfile(patientId: string) {
    return prisma.gynaeProfile.findUnique({
      where: { patientId },
    });
  }
}

export const gynaeService = new GynaeService();
