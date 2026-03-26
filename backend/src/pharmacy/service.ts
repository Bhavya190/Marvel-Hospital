import prisma from '../db';

export class PharmacyService {
  async getInventory() {
    // In a real app, this would query a Medicine table
    return [
      { id: '1', name: 'Paracetamol', stock: 100, price: 10 },
      { id: '2', name: 'Amoxicillin', stock: 50, price: 50 },
    ];
  }

  async dispenseMedicine(patientId: string, medicineId: string, quantity: number) {
    return prisma.invoice.create({
      data: {
        patientId,
        amount: 100, // Placeholder calculation
        status: 'PENDING',
        items: `Dispensed: ${medicineId} x ${quantity}`,
      },
    });
  }
}

export const pharmacyService = new PharmacyService();
