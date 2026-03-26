import { Router } from 'express';
import * as patientsController from './controller';
import { authenticateJWT } from '../middleware/auth';
import { authorizeRoles } from '../middleware/rbac';
import { Role } from '@prisma/client';

const router = Router();

router.use(authenticateJWT);

router.post(
  '/', 
  authorizeRoles(Role.SUPER_ADMIN, Role.ADMIN, Role.RECEPTIONIST, Role.DOCTOR, Role.GYNECOLOGIST, Role.NURSE),
  patientsController.createPatient
);

router.get(
  '/', 
  authorizeRoles(Role.SUPER_ADMIN, Role.ADMIN, Role.DOCTOR, Role.GYNECOLOGIST, Role.RECEPTIONIST, Role.NURSE),
  patientsController.getAllPatients
);

router.get(
  '/:id', 
  authorizeRoles(Role.SUPER_ADMIN, Role.ADMIN, Role.DOCTOR, Role.GYNECOLOGIST, Role.RECEPTIONIST, Role.NURSE),
  patientsController.getPatientById
);

router.patch(
  '/:id', 
  authorizeRoles(Role.SUPER_ADMIN, Role.ADMIN, Role.RECEPTIONIST, Role.DOCTOR, Role.GYNECOLOGIST, Role.NURSE),
  patientsController.updatePatient
);

export default router;
