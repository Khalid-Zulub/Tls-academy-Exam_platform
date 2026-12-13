-- Migration v3: student profile image
-- Stores a small, client-resized image as a data URL (e.g. "data:image/jpeg;base64,...").
-- Run once on an existing v2 database (local and Railway).

ALTER TABLE users
  ADD COLUMN profile_image MEDIUMTEXT NULL AFTER password;
