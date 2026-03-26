import { Router } from 'express';
import * as usersController from './controller';
import { authenticateJWT } from '../middleware/auth';

const router = Router();

router.use(authenticateJWT);

router.get('/profile', usersController.getProfile);

export default router;
