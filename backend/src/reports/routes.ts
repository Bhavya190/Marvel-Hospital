import { Router } from 'express';
import * as reportsController from './controller';
import { authenticateJWT } from '../middleware/auth';
import { authorizeRoles } from '../middleware/rbac';
import { Role } from '@prisma/client';

const router = Router();

router.use(authenticateJWT);

router.get(
  '/dashboard-stats', 
  authorizeRoles(
    Role.SUPER_ADMIN, 
    Role.ADMIN, 
    Role.DOCTOR, 
    Role.GYNECOLOGIST, 
    Role.NURSE, 
    Role.RECEPTIONIST, 
    Role.PHARMACIST, 
    Role.LAB_TECHNICIAN, 
    Role.BILLING
  ),
  reportsController.getDashboardStats
);

router.get(
  '/revenue', 
  authorizeRoles(Role.SUPER_ADMIN, Role.ADMIN, Role.BILLING),
  reportsController.getRevenueReport
);

export default router;
