// Export all services from a single entry point
export { default as api } from './api';
export { default as authService } from './authService';
export { default as jobService } from './jobService';
export { default as userService } from './userService';
export { default as applicationService } from './applicationService';
export { default as adminService } from './adminService';

// Re-export named exports for convenience
export { authService as auth } from './authService';
export { jobService as jobs } from './jobService';
export { userService as users } from './userService';
export { applicationService as applications } from './applicationService';
export { adminService as admin } from './adminService';