import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { requireAdmin } from '../utils/adminCheck.js';
import { getDashboardStats, getAllUsersProgress, getUserDetails } from '../controllers/dashboardController.js';

const router = express.Router();

// All dashboard routes are protected and admin-only
router.get('/stats', authenticate, requireAdmin, getDashboardStats);
router.get('/users', authenticate, requireAdmin, getAllUsersProgress);
router.get('/users/:userId', authenticate, requireAdmin, getUserDetails);

export default router;
