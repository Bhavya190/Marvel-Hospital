import prisma from '../db';
import { Invoice } from '@prisma/client';

export class BillingService {
  async createInvoice(data: any): Promise<Invoice> {
    return prisma.invoice.create({
      data,
    });
  }

  async getPatientInvoices(patientId: string): Promise<Invoice[]> {
    return prisma.invoice.findMany({
      where: { patientId },
    });
  }

  async updateInvoiceStatus(id: string, status: string): Promise<Invoice> {
    return prisma.invoice.update({
      where: { id },
      data: { status },
    });
  }
}

export const billingService = new BillingService();
