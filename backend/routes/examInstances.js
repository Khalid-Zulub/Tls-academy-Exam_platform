import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { requireAdmin } from '../utils/adminCheck.js';
import {
  getAllInstances,
  getActiveInstances,
  getInstanceById,
  createInstance,
  updateInstance,
  deleteInstance
} from '../controllers/examInstanceController.js';

const router = express.Router();

// Public route - get active instances (for students)
router.get('/active', authenticate, getActiveInstances);

// Admin routes
router.get('/', authenticate, requireAdmin, getAllInstances);
router.get('/:id', authenticate, requireAdmin, getInstanceById);
router.post('/', authenticate, requireAdmin, createInstance);
router.put('/:id', authenticate, requireAdmin, updateInstance);
router.delete('/:id', authenticate, requireAdmin, deleteInstance);

export default router;
