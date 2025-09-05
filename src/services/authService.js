import api from './api';

// Authentication service functions
export const authService = {
  // Login user
  login: async (email, password) => {
    try {
      const response = await api.post('/api/auth/login', {
        email,
        password,
      });
      
      if (response.data.success) {
        // Store token and user data in localStorage
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.data));
        return {
          success: true,
          user: response.data.data,
          token: response.data.token,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Login failed',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Register new user
  register: async (name, email, password, role = 'candidate', mobile = '') => {
    try {
      const response = await api.post('/api/auth/register', {
        name,
        email,
        password,
        role,
        mobile,
      });
      
      if (response.data.success) {
        // Store token and user data in localStorage
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.data));
        return {
          success: true,
          user: response.data.data,
          token: response.data.token,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Registration failed',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Get current user profile
  getCurrentUser: async () => {
    try {
      const response = await api.get('/api/auth/me');
      
      if (response.data.success) {
        // Update stored user data
        localStorage.setItem('user', JSON.stringify(response.data.data));
        return {
          success: true,
          user: response.data.data,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to get user profile',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Logout user
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    return { success: true };
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    return !!(token && user);
  },

  // Get stored user data
  getStoredUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  // Get stored token
  getStoredToken: () => {
    return localStorage.getItem('token');
  },

  // Set stored user data
  setStoredUser: (user) => {
    localStorage.setItem('user', JSON.stringify(user));
  },
};

export default authService;