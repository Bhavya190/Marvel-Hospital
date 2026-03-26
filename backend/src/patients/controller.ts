import { Request, Response } from 'express';
import { patientsService } from './service';

export const createPatient = async (req: Request, res: Response) => {
  try {
    const patient = await patientsService.create(req.body);
    res.status(201).json(patient);
  } catch (err: any) {
    console.error('Patient creation error:', err);
    res.status(400).json({ message: err.message });
  }
};

export const getAllPatients = async (req: Request, res: Response) => {
  try {
    const patients = await patientsService.findAll();
    res.json(patients);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getPatientById = async (req: Request, res: Response) => {
  try {
    const patient = await patientsService.findOne(req.params.id as string);
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    res.json(patient);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const updatePatient = async (req: Request, res: Response) => {
  try {
    const patient = await patientsService.update(req.params.id as string, req.body);
    res.json(patient);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};
