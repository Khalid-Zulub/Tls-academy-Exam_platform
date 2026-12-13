import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { getAllQuestions, getQuestionById, getQuestionByNumber } from '../controllers/questionController.js';

const router = express.Router();

// All question routes are protected
router.get('/', authenticate, getAllQuestions);
router.get('/:id', authenticate, getQuestionById);
router.get('/number/:number', authenticate, getQuestionByNumber);

export default router;
