import pool from '../config/database.js';

// Check if user is admin
export const isAdmin = async (userId) => {
  try {
    const [users] = await pool.execute(
      'SELECT id, mobile, email FROM users WHERE id = ?',
      [userId]
    );

    if (users.length === 0) {
      return false;
    }

    const user = users[0];
    
    // Admin criteria: mobile = '634570101' AND email = 'abuyahya@telesom.com' (email is UNIQUE)
    return user.mobile === '634570101' &&
           user.email === 'abuyahya@telesom.com';
  } catch (error) {
    console.error('Admin check error:', error);
    return false;
  }
};

// Middleware to check admin access
export const requireAdmin = async (req, res, next) => {
  try {
    const userId = req.userId;
    const adminStatus = await isAdmin(userId);

    if (!adminStatus) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin privileges required.'
      });
    }

    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error checking admin status'
    });
  }
};
