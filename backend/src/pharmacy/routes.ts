import { Router } from 'express';
import * as pharmacyController from './controller';
import { authenticateJWT } from '../middleware/auth';
import { authorizeRoles } from '../middleware/rbac';
import { Role } from '@prisma/client';

const router = Router();

router.use(authenticateJWT);

router.get(
  '/inventory', 
  authorizeRoles(Role.SUPER_ADMIN, Role.ADMIN, Role.PHARMACIST),
  pharmacyController.getInventory
);

router.post(
  '/dispense', 
  authorizeRoles(Role.PHARMACIST),
  pharmacyController.dispense
);

export default router;
