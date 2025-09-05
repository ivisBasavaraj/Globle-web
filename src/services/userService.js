import api from './api';

// User service functions
export const userService = {
  // Get all users (admin only)
  getUsers: async (filters = {}) => {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const url = queryParams ? `/api/users?${queryParams}` : '/api/users';
      
      const response = await api.get(url);
      
      if (response.data.success) {
        return {
          success: true,
          users: response.data.data,
          pagination: response.data.pagination,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to fetch users',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Get single user by ID (admin only)
  getUser: async (userId) => {
    try {
      const response = await api.get(`/api/users/${userId}`);
      
      if (response.data.success) {
        return {
          success: true,
          user: response.data.data,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to fetch user',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Create new user (admin only)
  createUser: async (userData) => {
    try {
      const response = await api.post('/api/users', userData);
      
      if (response.data.success) {
        return {
          success: true,
          user: response.data.data,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to create user',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Update user (admin only)
  updateUser: async (userId, userData) => {
    try {
      const response = await api.put(`/api/users/${userId}`, userData);
      
      if (response.data.success) {
        return {
          success: true,
          user: response.data.data,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to update user',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Delete user (admin only)
  deleteUser: async (userId) => {
    try {
      const response = await api.delete(`/api/users/${userId}`);
      
      if (response.data.success) {
        return {
          success: true,
          message: 'User deleted successfully',
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to delete user',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Approve/reject user (admin only)
  approveUser: async (userId, approved) => {
    try {
      const response = await api.post(`/api/users/${userId}/approve`, { approved });
      
      if (response.data.success) {
        return {
          success: true,
          user: response.data.data,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to update user approval status',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Mark basic info as complete (candidate only)
  setBasicInfoComplete: async () => {
    try {
      const response = await api.post('/api/users/me/basic-info-complete');
      
      if (response.data.success) {
        return {
          success: true,
          user: response.data.data,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to update basic info status',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },
};

export default userService;