import { Request, Response } from 'express';
import { pharmacyService } from './service';

export const getInventory = async (req: Request, res: Response) => {
  try {
    const inventory = await pharmacyService.getInventory();
    res.json(inventory);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const dispense = async (req: Request, res: Response) => {
  try {
    const { patientId, medicineId, quantity } = req.body;
    const result = await pharmacyService.dispenseMedicine(patientId, medicineId, quantity);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};
