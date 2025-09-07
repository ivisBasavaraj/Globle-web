// routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getCandidates,
  getEmployers,
  getJobs,
  getApplications,
  getApplicationTrends,
  getMostActiveEmployers,
  getAnalytics,
  getActivityLogs,
  getSettings,
  updateSettings,
  approveEmployer,
  deleteUser
} = require('../controllers/adminController');
const auth = require('../middleware/auth');

// All admin routes require authentication and admin role
const adminAuth = [auth(true), auth.authorize('admin')];

// Dashboard statistics
router.get('/dashboard/stats', adminAuth, getDashboardStats);

// User management
router.get('/candidates', adminAuth, getCandidates);
router.get('/employers', adminAuth, getEmployers);
router.get('/jobs', adminAuth, getJobs);
router.get('/applications', adminAuth, getApplications);

// Analytics endpoints
router.get('/analytics/application-trends', adminAuth, getApplicationTrends);
router.get('/analytics/active-employers', adminAuth, getMostActiveEmployers);
router.get('/analytics', adminAuth, getAnalytics);

// Activity logs
router.get('/activity-logs', adminAuth, getActivityLogs);

// Settings management
router.get('/settings', adminAuth, getSettings);
router.put('/settings', adminAuth, updateSettings);

// User actions
router.post('/users/:id/approve', adminAuth, approveEmployer);
router.delete('/users/:id', adminAuth, deleteUser);

module.exports = { basePath: '/api/admin', router };