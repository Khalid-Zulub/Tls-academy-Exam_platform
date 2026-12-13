import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { register, login, logout, updateProfileImage } from '../controllers/authController.js';

const router = express.Router();

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected route
router.post('/logout', authenticate, logout);
router.put('/profile-image', authenticate, updateProfileImage);

export default router;
