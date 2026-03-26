import { Request, Response } from 'express';
import { ipdService } from './service';

export const getWards = async (req: Request, res: Response) => {
  try {
    const wards = await ipdService.getWards();
    res.json(wards);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getAvailableBeds = async (req: Request, res: Response) => {
  try {
    const beds = await ipdService.getAvailableBeds();
    res.json(beds);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const admit = async (req: Request, res: Response) => {
  try {
    const { patientId, bedId } = req.body;
    const result = await ipdService.admitPatient(patientId, bedId);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const discharge = async (req: Request, res: Response) => {
  try {
    const { visitId, bedId } = req.params;
    const result = await ipdService.dischargePatient(visitId as string, bedId as string);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};
