import { Request, Response } from 'express';
import { billingService } from './service';

export const createInvoice = async (req: Request, res: Response) => {
  try {
    const invoice = await billingService.createInvoice(req.body);
    res.status(201).json(invoice);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const getPatientInvoices = async (req: Request, res: Response) => {
  try {
    const invoices = await billingService.getPatientInvoices(req.params.patientId as string);
    res.json(invoices);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const updateInvoiceStatus = async (req: Request, res: Response) => {
  try {
    const invoice = await billingService.updateInvoiceStatus(req.params.id as string, req.body.status);
    res.json(invoice);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};
