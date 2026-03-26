import { Request, Response } from 'express';
import { labService } from './service';

export const orderTest = async (req: Request, res: Response) => {
  try {
    const { patientId, testName } = req.body;
    const test = await labService.orderTest(patientId, testName);
    res.status(201).json(test);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const updateResult = async (req: Request, res: Response) => {
  try {
    const test = await labService.updateResult(req.params.id as string, req.body.result);
    res.json(test);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const getPatientResults = async (req: Request, res: Response) => {
  try {
    const results = await labService.getPatientLabResults(req.params.patientId as string);
    res.json(results);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
