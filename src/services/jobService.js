import api from './api';

// Job service functions
export const jobService = {
  // Get all jobs
  getJobs: async (filters = {}) => {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const url = queryParams ? `/api/jobs?${queryParams}` : '/api/jobs';
      
      const response = await api.get(url);
      
      if (response.data.success) {
        return {
          success: true,
          jobs: response.data.jobs || response.data.data,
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

  // Get jobs by employer
  getEmployerJobs: async (employerId) => {
    try {
      const response = await api.get(`/api/jobs?employer=${employerId}`);
      
      if (response.data.success) {
        return {
          success: true,
          jobs: response.data.jobs || response.data.data,
          pagination: response.data.pagination,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to fetch employer jobs',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Get single job by ID
  getJob: async (jobId) => {
    try {
      const response = await api.get(`/api/jobs/${jobId}`);
      
      if (response.data.success) {
        return {
          success: true,
          job: response.data.data,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to fetch job',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Create new job (employer/admin only)
  createJob: async (jobData) => {
    try {
      const response = await api.post('/api/jobs', jobData);
      
      if (response.data.success) {
        return {
          success: true,
          job: response.data.data,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to create job',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Check if employer can post jobs
  canPostJobs: async () => {
    try {
      const response = await api.get('/api/jobs/can-post');
      return {
        success: true,
        canPost: response.data.canPost,
        message: response.data.message
      };
    } catch (error) {
      return {
        success: false,
        canPost: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Update job (employer/admin only)
  updateJob: async (jobId, jobData) => {
    try {
      const response = await api.put(`/api/jobs/${jobId}`, jobData);
      
      if (response.data.success) {
        return {
          success: true,
          job: response.data.data,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to update job',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Delete job (admin only)
  deleteJob: async (jobId) => {
    try {
      const response = await api.delete(`/api/jobs/${jobId}`);
      
      if (response.data.success) {
        return {
          success: true,
          message: 'Job deleted successfully',
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to delete job',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },
};

export default jobService;