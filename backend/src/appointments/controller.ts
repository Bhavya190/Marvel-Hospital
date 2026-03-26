import { Request, Response } from 'express';
import { appointmentsService } from './service';

export const createAppointment = async (req: Request, res: Response) => {
  try {
    const appt = await appointmentsService.create(req.body);
    res.status(201).json(appt);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const getAllAppointments = async (req: Request, res: Response) => {
  try {
    const appts = await appointmentsService.findAll();
    res.json(appts);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const updateAppointmentStatus = async (req: Request, res: Response) => {
  try {
    const appt = await appointmentsService.updateStatus(req.params.id as string, req.body.status);
    res.json(appt);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};
