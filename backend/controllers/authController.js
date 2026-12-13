import pool from '../config/database.js';
import bcrypt from 'bcryptjs';
import { generateToken } from '../config/jwt.js';

// Profile images arrive as small data URLs (the frontend resizes them first).
const MAX_PROFILE_IMAGE_LENGTH = 700 * 1024; // ~500 KB of image data
const PROFILE_IMAGE_PATTERN = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/;

// Returns an error message, or null if the value is acceptable. A profile image is required.
const validateProfileImage = (image) => {
  if (image === undefined || image === null || image === '') {
    return 'Profile image is required';
  }
  if (typeof image !== 'string' || !PROFILE_IMAGE_PATTERN.test(image)) {
    return 'Profile image must be a PNG, JPEG or WebP image';
  }
  if (image.length > MAX_PROFILE_IMAGE_LENGTH) {
    return 'Profile image is too large';
  }
  return null;
};

// Register new user
export const register = async (req, res) => {
  try {
    const { name, mobile, email, password, profileImage } = req.body;

    // Validation
    if (!name || !mobile || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required (name, mobile, email, password)'
      });
    }

    const imageError = validateProfileImage(profileImage);
    if (imageError) {
      return res.status(400).json({ success: false, message: imageError });
    }

    // Check if user already exists
    const [existingUsers] = await pool.execute(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );

    if (existingUsers.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'User with this email already exists'
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Insert user
    const [result] = await pool.execute(
      'INSERT INTO users (name, mobile, email, password, profile_image) VALUES (?, ?, ?, ?, ?)',
      [name, mobile, email, hashedPassword, profileImage]
    );

    // Generate token
    const token = generateToken(result.insertId);

    // Store token in database
    try {
      const expiresAt = new Date();
      expiresAt.setHours(expiresAt.getHours() + 24);
      
      await pool.execute(
        'INSERT INTO jwt_tokens (user_id, token, expires_at) VALUES (?, ?, ?)',
        [result.insertId, token, expiresAt]
      );
    } catch (error) {
      console.error('Error storing token:', error);
    }

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
      user: {
        id: result.insertId,
        name,
        email,
        mobile,
        profileImage
      }
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during registration'
    });
  }
};

// Login user
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }

    // Find user
    const [users] = await pool.execute(
      'SELECT id, name, email, mobile, password, profile_image FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    const user = users[0];

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Generate token
    const token = generateToken(user.id);

    // Store token in database
    try {
      const expiresAt = new Date();
      expiresAt.setHours(expiresAt.getHours() + 24);
      
      await pool.execute(
        'INSERT INTO jwt_tokens (user_id, token, expires_at) VALUES (?, ?, ?)',
        [user.id, token, expiresAt]
      );
    } catch (error) {
      console.error('Error storing token:', error);
    }

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        profileImage: user.profile_image || null
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login'
    });
  }
};

// Logout user
export const logout = async (req, res) => {
  try {
    const userId = req.userId;
    const token = req.headers.authorization?.split(' ')[1];

    // Delete token from database
    if (token) {
      await pool.execute(
        'DELETE FROM jwt_tokens WHERE user_id = ? AND token = ?',
        [userId, token]
      );
    }

    // Terminate any active exam sessions
    await pool.execute(
      'UPDATE exam_sessions SET status = "expired" WHERE user_id = ? AND status = "in_progress"',
      [userId]
    );

    res.json({
      success: true,
      message: 'Logged out successfully. All sessions terminated.'
    });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({
      success: false,
      message: 'Error during logout'
    });
  }
};

// Replace the logged-in user's profile image (it cannot be removed)
export const updateProfileImage = async (req, res) => {
  try {
    const { profileImage } = req.body;

    const imageError = validateProfileImage(profileImage);
    if (imageError) {
      return res.status(400).json({ success: false, message: imageError });
    }

    await pool.execute(
      'UPDATE users SET profile_image = ? WHERE id = ?',
      [profileImage, req.userId]
    );

    res.json({
      success: true,
      message: 'Profile image updated',
      profileImage
    });
  } catch (error) {
    console.error('Update profile image error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating profile image'
    });
  }
};
