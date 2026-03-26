import { Router } from 'express';
import * as billingController from './controller';
import { authenticateJWT } from '../middleware/auth';
import { authorizeRoles } from '../middleware/rbac';
import { Role } from '@prisma/client';

const router = Router();

router.use(authenticateJWT);

router.post(
  '/', 
  authorizeRoles(Role.SUPER_ADMIN, Role.ADMIN, Role.ACCOUNTANT),
  billingController.createInvoice
);

router.get(
  '/patient/:patientId', 
  authorizeRoles(Role.SUPER_ADMIN, Role.ADMIN, Role.BILLING, Role.RECEPTIONIST),
  billingController.getPatientInvoices
);

router.patch(
  '/:id/status', 
  authorizeRoles(Role.SUPER_ADMIN, Role.ADMIN, Role.ACCOUNTANT),
  billingController.updateInvoiceStatus
);

export default router;
