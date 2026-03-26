import { Request, Response } from 'express';
import { gynaeService } from './service';

export const upsertProfile = async (req: Request, res: Response) => {
  try {
    const profile = await gynaeService.createOrUpdateProfile(req.params.patientId as string, req.body);
    res.json(profile);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const getProfile = async (req: Request, res: Response) => {
  try {
    const profile = await gynaeService.getProfile(req.params.patientId as string);
    if (!profile) return res.status(404).json({ message: 'Profile not found' });
    res.json(profile);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
