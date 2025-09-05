import api from './api';

// Application service functions
export const applicationService = {
  // Get all applications
  getApplications: async (filters = {}) => {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const url = queryParams ? `/api/applications?${queryParams}` : '/api/applications';
      
      const response = await api.get(url);
      
      if (response.data.success) {
        return {
          success: true,
          applications: response.data.data,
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

  // Get single application by ID
  getApplication: async (applicationId) => {
    try {
      const response = await api.get(`/api/applications/${applicationId}`);
      
      if (response.data.success) {
        return {
          success: true,
          application: response.data.data,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to fetch application',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Create new application
  createApplication: async (applicationData) => {
    try {
      const response = await api.post('/api/applications', {
        job: applicationData.jobId || applicationData.job,
        candidate: applicationData.candidateId || applicationData.candidate,
        ...applicationData,
      });
      
      if (response.data.success) {
        return {
          success: true,
          application: response.data.data,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to create application',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Update application
  updateApplication: async (applicationId, applicationData) => {
    try {
      const response = await api.put(`/api/applications/${applicationId}`, applicationData);
      
      if (response.data.success) {
        return {
          success: true,
          application: response.data.data,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to update application',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Delete application
  deleteApplication: async (applicationId) => {
    try {
      const response = await api.delete(`/api/applications/${applicationId}`);
      
      if (response.data.success) {
        return {
          success: true,
          message: 'Application deleted successfully',
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to delete application',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Apply for a job (convenience method)
  applyForJob: async (jobId, applicationData = {}) => {
    try {
      const response = await api.post('/api/applications', {
        job: jobId,
        candidate: applicationData.candidateId,
        ...applicationData,
      });
      
      if (response.data.success) {
        return {
          success: true,
          application: response.data.data,
        };
      }
      
      return {
        success: false,
        message: response.data.message || 'Failed to apply for job',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },

  // Get applications for employer's jobs
  getEmployerApplications: async (employerId) => {
    try {
      const response = await api.get(`/api/applications?employer=${employerId}`);
      
      if (response.data.success) {
        return {
          success: true,
          applications: response.data.data,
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
};

export default applicationService;