import { Router } from 'express';
import * as ipdController from './controller';
import { authenticateJWT } from '../middleware/auth';
import { authorizeRoles } from '../middleware/rbac';
import { Role } from '@prisma/client';

const router = Router();

router.use(authenticateJWT);

router.get(
  '/wards', 
  authorizeRoles(Role.SUPER_ADMIN, Role.ADMIN, Role.NURSE, Role.DOCTOR),
  ipdController.getWards
);

router.get(
  '/available-beds', 
  authorizeRoles(Role.SUPER_ADMIN, Role.ADMIN, Role.RECEPTIONIST, Role.NURSE),
  ipdController.getAvailableBeds
);

router.post(
  '/admit', 
  authorizeRoles(Role.ADMIN, Role.NURSE),
  ipdController.admit
);

router.post(
  '/discharge/:visitId/:bedId', 
  authorizeRoles(Role.ADMIN, Role.DOCTOR),
  ipdController.discharge
);

export default router;
