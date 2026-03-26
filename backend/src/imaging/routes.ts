import { Router } from 'express';
import * as imagingController from './controller';
import { authenticateJWT } from '../middleware/auth';
import { authorizeRoles } from '../middleware/rbac';
import { Role } from '@prisma/client';

const router = Router();

router.use(authenticateJWT);

router.post(
  '/order', 
  authorizeRoles(Role.SUPER_ADMIN, Role.ADMIN, Role.GYNECOLOGIST, Role.DOCTOR),
  imagingController.orderImaging
);

router.get(
  '/orders', 
  authorizeRoles(Role.SUPER_ADMIN, Role.ADMIN, Role.RADIOLOGIST, Role.DOCTOR),
  imagingController.getOrders
);

export default router;
