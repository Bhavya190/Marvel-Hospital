import prisma from '../db';
import { usersService } from '../users/service';
import * as bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export class AuthService {
  async signIn(email: string, pass: string): Promise<any> {
    const user = await usersService.findOne(email);
    if (!user) {
      throw new Error('Invalid credentials');
    }
    const isMatch = await bcrypt.compare(pass, user.password);
    if (!isMatch) {
      throw new Error('Invalid credentials');
    }
    const payload = { sub: user.id, email: user.email, role: user.role };
    const token = jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: '1d' });
    
    return {
      access_token: token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    };
  }

  async signUp(userData: any): Promise<any> {
    const existingUser = await usersService.findOne(userData.email);
    if (existingUser) {
      throw new Error('User already exists');
    }
    return usersService.create(userData);
  }
}

export const authService = new AuthService();
