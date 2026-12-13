-- ============================================
-- FULL STACK EXAM PLATFORM - DATABASE SCHEMA V2
-- WITH EXAM INSTANCES
-- ============================================

-- Create database
CREATE DATABASE IF NOT EXISTS exam_platform;
USE exam_platform;

-- 1. USERS TABLE
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  mobile VARCHAR(20) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  profile_image MEDIUMTEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. EXAM INSTANCES TABLE (NEW)
CREATE TABLE IF NOT EXISTS exam_instances (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(200) NOT NULL,
  class_name VARCHAR(100) NOT NULL,
  location VARCHAR(200) NOT NULL,
  participants_count INT DEFAULT 0,
  pass_mark INT DEFAULT 60,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_is_active (is_active)
);

-- 3. QUESTIONS TABLE
CREATE TABLE IF NOT EXISTS questions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  question_number INT NOT NULL UNIQUE,
  section VARCHAR(50) NOT NULL,
  question_text TEXT NOT NULL,
  option_a TEXT NOT NULL,
  option_b TEXT NOT NULL,
  option_c TEXT NOT NULL,
  option_d TEXT NOT NULL,
  correct_answer CHAR(1) NOT NULL,
  points INT DEFAULT 1,
  time_limit INT DEFAULT 90,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. EXAM SESSIONS TABLE (UPDATED - now linked to exam_instance)
CREATE TABLE IF NOT EXISTS exam_sessions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  exam_instance_id INT NOT NULL,
  started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  submitted_at TIMESTAMP NULL,
  total_questions INT DEFAULT 40,
  questions_answered INT DEFAULT 0,
  correct_answers INT DEFAULT 0,
  score INT DEFAULT 0,
  percentage DECIMAL(5,2) DEFAULT 0.00,
  grade VARCHAR(10) DEFAULT 'F',
  status ENUM('in_progress', 'completed', 'expired') DEFAULT 'in_progress',
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (exam_instance_id) REFERENCES exam_instances(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_exam_instance_id (exam_instance_id),
  INDEX idx_status (status)
);

-- 5. ANSWERS TABLE (UPDATED - now linked to exam_instance via session)
CREATE TABLE IF NOT EXISTS answers (
  id INT PRIMARY KEY AUTO_INCREMENT,
  session_id INT NOT NULL,
  question_id INT NOT NULL,
  selected_answer CHAR(1) NULL,
  is_correct BOOLEAN DEFAULT FALSE,
  time_taken INT DEFAULT 0,
  time_expired BOOLEAN DEFAULT FALSE,
  answered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (session_id) REFERENCES exam_sessions(id) ON DELETE CASCADE,
  FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE,
  UNIQUE KEY unique_session_question (session_id, question_id),
  INDEX idx_session_id (session_id),
  INDEX idx_question_id (question_id)
);

-- 6. JWT TOKENS TABLE
CREATE TABLE IF NOT EXISTS jwt_tokens (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  token TEXT NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_expires_at (expires_at)
);
