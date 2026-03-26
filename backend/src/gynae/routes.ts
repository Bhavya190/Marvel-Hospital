import { Router } from 'express';
import * as gynaeController from './controller';
import { authenticateJWT } from '../middleware/auth';
import { authorizeRoles } from '../middleware/rbac';
import { Role } from '@prisma/client';

const router = Router();

router.use(authenticateJWT);

router.post(
  '/profile/:patientId', 
  authorizeRoles(Role.SUPER_ADMIN, Role.ADMIN, Role.GYNECOLOGIST),
  gynaeController.upsertProfile
);

router.get(
  '/profile/:patientId', 
  authorizeRoles(Role.SUPER_ADMIN, Role.ADMIN, Role.GYNECOLOGIST, Role.NURSE),
  gynaeController.getProfile
);

export default router;
