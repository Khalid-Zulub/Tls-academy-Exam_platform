import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Get current directory for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load .env file FIRST before any other imports
dotenv.config({ path: join(__dirname, '.env') });

// Now import database and routes
import { testConnection } from './config/database.js';
import authRoutes from './routes/auth.js';
import questionRoutes from './routes/questions.js';
import answerRoutes from './routes/answers.js';
import dashboardRoutes from './routes/dashboard.js';
import examInstanceRoutes from './routes/examInstances.js';

const app = express();
const PORT = process.env.PORT || 4700;

// CORS configuration
// Option 1: Allow specific frontend URL (recommended for production)
// Option 2: Allow all origins (for development/testing only - NOT recommended for production)
// const allowAllOrigins = process.env.DISABLE_CORS === 'true' || process.env.NODE_ENV === 'development';
const allowAllOrigins = true;

if (allowAllOrigins) {
  // Allow all origins (DISABLE CORS - NOT SECURE FOR PRODUCTION)
  app.use(cors({
    origin: '*',
    credentials: false,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  }));
} else {
  // Allow specific frontend URL (RECOMMENDED)
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:4800';
  app.use(cors({
    origin: frontendUrl,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  }));
}
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// Test database connection
testConnection();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/answers', answerRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/exam-instances', examInstanceRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Exam Platform API is running',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 API Health: http://localhost:${PORT}/api/health`);
});
