import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { 
  startExam, 
  submitAnswer, 
  getSessionProgress, 
  submitExam,
  getExamResult
} from '../controllers/answerController.js';

const router = express.Router();

// All answer routes are protected
router.post('/start', authenticate, startExam);
router.post('/submit', authenticate, submitAnswer);
router.get('/progress/:sessionId', authenticate, getSessionProgress);
router.post('/finish', authenticate, submitExam);
router.get('/result/:instanceId', authenticate, getExamResult);

export default router;
