-- Migration v4: code snippets in questions
-- code_snippet: optional code shown under the question text (rendered as a code block).
-- code_options: TRUE = render options as code, FALSE = plain text,
--               NULL = old behaviour (options containing "<" are shown as code).
-- Run once on an existing v3 database (local and Railway).
-- backend/scripts/seedAdvancedExam.js also adds these columns automatically if they are missing.

ALTER TABLE questions
  ADD COLUMN code_snippet TEXT NULL AFTER question_text,
  ADD COLUMN code_options BOOLEAN NULL AFTER option_d;
