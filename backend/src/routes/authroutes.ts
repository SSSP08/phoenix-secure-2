import { Router } from 'express';
import { register, login, logout } from '../controllers/authController.js';

const router = Router();

/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @body { email, name, password }
 */
router.post('/register', register);

/**
 * @route POST /api/auth/login
 * @description Login a user
 * @body { email, password }
 */
router.post('/login', login);

/**
 * @route POST /api/auth/logout
 * @description Logout a user
 */
router.post('/logout', logout);

export default router;
