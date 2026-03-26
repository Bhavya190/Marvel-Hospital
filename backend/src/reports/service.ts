import prisma from '../db';

export class ReportsService {
  async getDashboardStats() {
    const [patientCount, apptCount, ipdCount, revenue] = await Promise.all([
      prisma.patient.count(),
      prisma.appointment.count({
        where: {
          dateTime: {
            gte: new Date(new Date().setHours(0, 0, 0, 0)),
            lte: new Date(new Date().setHours(23, 59, 59, 999)),
          },
        },
      }),
      prisma.visit.count({
        where: { type: 'IPD' },
      }),
      prisma.invoice.aggregate({
        _sum: { amount: true },
        where: { status: 'PAID' },
      }),
    ]);

    return {
      patientCount,
      apptCount,
      ipdCount,
      revenue: revenue._sum.amount || 0,
    };
  }

  async generateRevenueReport(startDate: Date, endDate: Date) {
    return prisma.invoice.findMany({
      where: {
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
      },
      include: { patient: true },
    });
  }
}

export const reportsService = new ReportsService();
