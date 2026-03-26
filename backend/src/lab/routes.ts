import { Router } from 'express';
import * as labController from './controller';
import { authenticateJWT } from '../middleware/auth';
import { authorizeRoles } from '../middleware/rbac';
import { Role } from '@prisma/client';

const router = Router();

router.use(authenticateJWT);

router.post(
  '/order', 
  authorizeRoles(Role.SUPER_ADMIN, Role.ADMIN, Role.GYNECOLOGIST, Role.NURSE),
  labController.orderTest
);

router.patch(
  '/:id/result', 
  authorizeRoles(Role.SUPER_ADMIN, Role.ADMIN, Role.LAB_TECHNICIAN),
  labController.updateResult
);

router.get(
  '/patient/:patientId', 
  authorizeRoles(Role.SUPER_ADMIN, Role.ADMIN, Role.GYNECOLOGIST, Role.NURSE, Role.LAB_TECH),
  labController.getPatientResults
);

export default router;
