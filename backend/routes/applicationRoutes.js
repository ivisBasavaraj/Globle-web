// routes/applicationRoutes.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  createApplication,
  getApplications,
  getApplication,
  updateApplication,
  deleteApplication,
} = require('../controllers/applicationController');

router.route('/')
  .get(auth(false), getApplications)
  .post(auth(false), createApplication);

router.route('/:id')
  .get(getApplication)
  .put(updateApplication)
  .delete(deleteApplication);

module.exports = { basePath: '/api/applications', router };