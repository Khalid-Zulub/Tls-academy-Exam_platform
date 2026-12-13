-- ============================================
-- MIGRATION SCRIPT - Add Exam Instances
-- Run this if you already have the database
-- ============================================

USE exam_platform;

-- Add exam_instances table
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

-- Add exam_instance_id to exam_sessions (if column doesn't exist)
-- First, check if column exists, if not add it
SET @col_exists = (
  SELECT COUNT(*) 
  FROM INFORMATION_SCHEMA.COLUMNS 
  WHERE TABLE_SCHEMA = 'exam_platform' 
  AND TABLE_NAME = 'exam_sessions' 
  AND COLUMN_NAME = 'exam_instance_id'
);

SET @sql = IF(@col_exists = 0,
  'ALTER TABLE exam_sessions ADD COLUMN exam_instance_id INT NOT NULL DEFAULT 1 AFTER user_id, ADD FOREIGN KEY (exam_instance_id) REFERENCES exam_instances(id) ON DELETE CASCADE, ADD INDEX idx_exam_instance_id (exam_instance_id)',
  'SELECT "Column exam_instance_id already exists" AS message'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Create a default exam instance for existing data
INSERT INTO exam_instances (name, class_name, location, participants_count, pass_mark, is_active)
VALUES ('Default Exam Instance', 'Full Stack Development', 'Telesom Academy', 0, 60, TRUE)
ON DUPLICATE KEY UPDATE name = name;

-- Update existing sessions to use default instance (if any exist)
UPDATE exam_sessions 
SET exam_instance_id = (SELECT id FROM exam_instances WHERE name = 'Default Exam Instance' LIMIT 1)
WHERE exam_instance_id = 0 OR exam_instance_id IS NULL;
