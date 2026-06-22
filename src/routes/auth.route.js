import * as authController from '../controllers/auth.controller.js';
import { authenticate } from '../middleware/authenticate.middleware.js';
import {Router} from 'express';

const router = Router();

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/profile', authenticate, authController.getProfile);

export default router;