import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

// Check if user is admin
const isAdminUser = (user) => {
  if (!user) return false;
  return user.mobile === '634570101' &&
         user.email === 'abuyahya@telesom.com';
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (token) {
      // Token exists, user is logged in
      // Try to get user from localStorage
      const savedUser = localStorage.getItem('user');
      if (savedUser) {
        try {
          const userData = JSON.parse(savedUser);
          setUser(userData);
          setIsAdmin(isAdminUser(userData));
        } catch (e) {
          console.error('Error parsing user data:', e);
        }
      }
      setLoading(false);
    } else {
      setLoading(false);
    }
  }, [token]);

  const login = async (email, password) => {
    try {
      const response = await authAPI.login({ email, password });
      const { token, user } = response.data;
      
      const adminStatus = isAdminUser(user);
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      setToken(token);
      setUser(user);
      setIsAdmin(adminStatus);
      
      return { success: true, user, isAdmin: adminStatus };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed'
      };
    }
  };

  const register = async (name, mobile, email, password, profileImage) => {
    try {
      const response = await authAPI.register({ name, mobile, email, password, profileImage });
      const { token, user } = response.data;
      
      const adminStatus = isAdminUser(user);
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      setToken(token);
      setUser(user);
      setIsAdmin(adminStatus);
      
      return { success: true, user, isAdmin: adminStatus };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Registration failed'
      };
    }
  };

  // Replace the user's photo with a new data URL (it is required, so it can't be removed)
  const updateProfileImage = async (profileImage) => {
    try {
      const response = await authAPI.updateProfileImage(profileImage);
      const updatedUser = { ...user, profileImage: response.data.profileImage };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Could not update profile image'
      };
    }
  };

  const logout = async () => {
    try {
      // Call logout API to terminate sessions and remove tokens
      await authAPI.logout();
    } catch (error) {
      console.error('Logout API error:', error);
      // Continue with local logout even if API fails
    }
    
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider value={{ user, token, isAdmin, login, register, logout, updateProfileImage, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
