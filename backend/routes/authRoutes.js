// routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { register, login, me } = require('../controllers/authController');
const { getAllUsers, updateUser } = require('../controllers/userController');
const auth = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.get('/me', auth(true), me);

// User management routes
router.get('/users', auth(true), getAllUsers);
router.put('/users/:id', auth(true), updateUser);

module.exports = { basePath: '/api/auth', router };