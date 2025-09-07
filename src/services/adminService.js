import api from './api';

// Admin service functions
export const adminService = {
  // Get admin dashboard statistics
  getDashboardStats: async () => {
    try {
      const response = await api.get('/api/admin/dashboard/stats');
      
      if (response.data.success) {
        return {
          success: true,
          stats: response.data.stats,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to fetch dashboard stats',
      };
    } catch (error) {
      console.error('Dashboard stats error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Get all candidates (admin only)
  getCandidates: async (filters = {}) => {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const url = queryParams ? `/api/admin/candidates?${queryParams}` : '/api/admin/candidates';
      
      const response = await api.get(url);
      
      if (response.data.success) {
        return {
          success: true,
          candidates: response.data.candidates,
          pagination: response.data.pagination,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to fetch candidates',
      };
    } catch (error) {
      console.error('Get candidates error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Get all employers (admin only)
  getEmployers: async (filters = {}) => {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const url = queryParams ? `/api/admin/employers?${queryParams}` : '/api/admin/employers';
      
      const response = await api.get(url);
      
      if (response.data.success) {
        return {
          success: true,
          employers: response.data.employers,
          pagination: response.data.pagination,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to fetch employers',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Get all jobs (admin only)
  getJobs: async (filters = {}) => {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const url = queryParams ? `/api/admin/jobs?${queryParams}` : '/api/admin/jobs';
      
      const response = await api.get(url);
      
      if (response.data.success) {
        return {
          success: true,
          jobs: response.data.jobs,
          pagination: response.data.pagination,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to fetch jobs',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Get all applications (admin only)
  getApplications: async (filters = {}) => {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const url = queryParams ? `/api/admin/applications?${queryParams}` : '/api/admin/applications';
      
      const response = await api.get(url);
      
      if (response.data.success) {
        return {
          success: true,
          applications: response.data.applications,
          pagination: response.data.pagination,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to fetch applications',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Get most active employers for homepage
  getMostActiveEmployers: async () => {
    try {
      const response = await api.get('/api/admin/employers?sortBy=jobCount&limit=8');
      
      if (response.data.success) {
        return {
          success: true,
          employers: response.data.employers || response.data.data || [],
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to fetch active employers',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Approve/reject employer (admin only)
  approveEmployer: async (employerId, approved) => {
    try {
      const response = await api.post(`/api/admin/employers/${employerId}/approve`, { approved });
      
      if (response.data.success) {
        return {
          success: true,
          employer: response.data.data,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to update employer approval status',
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
      const response = await api.delete(`/api/admin/users/${userId}`);
      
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

  // Get admin activity logs
  getActivityLogs: async (filters = {}) => {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const url = queryParams ? `/api/admin/activity-logs?${queryParams}` : '/api/admin/activity-logs';
      
      const response = await api.get(url);
      
      if (response.data.success) {
        return {
          success: true,
          logs: response.data.data,
          pagination: response.data.pagination,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to fetch activity logs',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Get system settings (admin only)
  getSettings: async () => {
    try {
      const response = await api.get('/api/admin/settings');
      
      if (response.data.success) {
        return {
          success: true,
          settings: response.data.data,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to fetch settings',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Update system settings (admin only)
  updateSettings: async (settings) => {
    try {
      const response = await api.put('/api/admin/settings', settings);
      
      if (response.data.success) {
        return {
          success: true,
          settings: response.data.data,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to update settings',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Get application trends data for charts
  getApplicationTrends: async (period = '6months') => {
    try {
      const response = await api.get(`/api/admin/analytics/application-trends?period=${period}`);
      
      if (response.data.success) {
        return {
          success: true,
          trends: response.data.trends,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to fetch application trends',
      };
    } catch (error) {
      console.error('Application trends error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Get most active employers data for pie chart
  getMostActiveEmployers: async (limit = 5) => {
    try {
      const response = await api.get(`/api/admin/analytics/active-employers?limit=${limit}`);
      
      if (response.data.success) {
        return {
          success: true,
          employers: response.data.employers,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to fetch active employers',
      };
    } catch (error) {
      console.error('Active employers error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Get comprehensive analytics data
  getAnalytics: async (timeRange = 'month') => {
    try {
      const response = await api.get(`/api/admin/analytics?range=${timeRange}`);
      
      if (response.data.success) {
        return {
          success: true,
          analytics: response.data.data,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to fetch analytics',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },
};

export default adminService;