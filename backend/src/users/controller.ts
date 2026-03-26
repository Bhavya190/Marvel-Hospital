import { Request, Response } from 'express';
import { usersService } from './service';
import { AuthRequest } from '../middleware/auth';

export const getProfile = async (req: AuthRequest, res: Response) => {
  try {
    const user = await usersService.findById(req.user.sub);
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    // Don't return password
    const { password, ...userData } = user;
    res.json(userData);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
