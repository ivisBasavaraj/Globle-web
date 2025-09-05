// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const {
  createUser,
  getUsers,
  getUser,
  updateUser,
  deleteUser,
  approveUser,
  setBasicInfoFlag,
} = require('../controllers/userController');
const auth = require('../middleware/auth');

// Admin-only management
router.route('/')
  .get(auth(true), auth.authorize('admin'), getUsers)
  .post(auth(true), auth.authorize('admin'), createUser);

// Allow users to access their own profile
router.route('/:id')
  .get(auth(false), getUser)
  .put(auth(false), updateUser)
  .delete(auth(true), auth.authorize('admin'), deleteUser);

// Candidate marks basic info complete
router.post('/me/basic-info-complete', auth(true), auth.authorize('candidate'), setBasicInfoFlag);

// Admin approves/rejects a user
router.post('/:id/approve', auth(true), auth.authorize('admin'), approveUser);

module.exports = { basePath: '/api/users', router };