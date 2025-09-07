// Prevent base64 conversion for large images
export const optimizeImageSrc = (src) => {
  // If it's already a data URL and too long, convert back to regular URL
  if (src.startsWith('data:') && src.length > 8192) {
    console.warn('Image data URL too long, using fallback');
    return '/assets/images/placeholder.png';
  }
  return src;
};

// Validate image file size (2MB max)
export const validateImageSize = (file) => {
  const maxSize = 2 * 1024 * 1024; // 2MB
  return file.size <= maxSize;
};

export const createImageUrl = (path) => {
  const baseUrl = process.env.PUBLIC_URL || '';
  return `${baseUrl}/assets/${path}`;
};