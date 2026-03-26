import { Request, Response } from 'express';
import { imagingService } from './service';

export const orderImaging = async (req: Request, res: Response) => {
  try {
    const { patientId, testName } = req.body;
    const order = await imagingService.orderImaging(patientId, testName);
    res.status(201).json(order);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const getOrders = async (req: Request, res: Response) => {
  try {
    // Placeholder - in a real app, this would filter by imaging tests
    res.json([]);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
