import { Router } from 'express';
import * as appointmentsController from './controller';
import { authenticateJWT } from '../middleware/auth';
import { authorizeRoles } from '../middleware/rbac';
import { Role } from '@prisma/client';

const router = Router();

router.use(authenticateJWT);

router.post(
  '/', 
  authorizeRoles(Role.SUPER_ADMIN, Role.ADMIN, Role.RECEPTIONIST),
  appointmentsController.createAppointment
);

router.get(
  '/', 
  authorizeRoles(Role.SUPER_ADMIN, Role.ADMIN, Role.GYNECOLOGIST, Role.RECEPTIONIST, Role.NURSE),
  appointmentsController.getAllAppointments
);

router.patch(
  '/:id/status', 
  authorizeRoles(Role.SUPER_ADMIN, Role.ADMIN, Role.GYNECOLOGIST, Role.RECEPTIONIST),
  appointmentsController.updateAppointmentStatus
);

export default router;
