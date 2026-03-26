import { Request, Response } from 'express';
import { reportsService } from './service';

export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    const stats = await reportsService.getDashboardStats();
    res.json(stats);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getRevenueReport = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate } = req.query;
    const report = await reportsService.generateRevenueReport(
      new Date(startDate as string),
      new Date(endDate as string)
    );
    res.json(report);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};
