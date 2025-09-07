import api from './api';

export const uploadService = {
  // Upload image file
  uploadImage: async (file, type = 'profile') => {
    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('type', type);

      const response = await api.post('/api/files/upload-image', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success) {
        return {
          success: true,
          data: response.data.data,
        };
      }

      return {
        success: false,
        message: response.data.message || 'Failed to upload image',
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    }
  },
};

export default uploadService;