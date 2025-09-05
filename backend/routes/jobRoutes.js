// routes/jobRoutes.js
const express = require('express');
const router = express.Router();
const {
  createJob,
  getJobs,
  getJob,
  updateJob,
  deleteJob,
  canPostJobs,
} = require('../controllers/jobController');
const auth = require('../middleware/auth');

// Check if employer can post jobs
router.get('/can-post', auth(true), auth.authorize('employer'), canPostJobs);

// Job listings should only be visible to approved candidates (and any other roles you choose)
router.route('/')
  .get(auth(true), getJobs)
  .post(auth(true), auth.authorize('employer', 'admin'), createJob);

router.route('/:id')
  .get(auth(true), auth.requireApproved('candidate'), getJob)
  .put(auth(true), auth.authorize('employer', 'admin'), updateJob)
  .delete(auth(true), auth.authorize('admin'), deleteJob);

module.exports = { basePath: '/api/jobs', router };