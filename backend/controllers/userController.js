// controllers/userController.js
const User = require('../models/User');
const { createOne, getAll, getOne, updateOne, deleteOne } = require('./crudFactory');

// Admin approve/reject
async function approveUser(req, res, next) {
  try {
    const { id } = req.params;
    const { approved } = req.body; // true/false
    const user = await User.findByIdAndUpdate(
      id,
      { isApproved: !!approved, approvedAt: approved ? new Date() : null },
      { new: true }
    );
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    return res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
}

// Candidate marks basic info complete
async function setBasicInfoFlag(req, res, next) {
  try {
    const userId = req.user.id;
    const user = await User.findByIdAndUpdate(
      userId,
      { hasBasicInfo: true },
      { new: true }
    );
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    return res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
}

// Get all users with optional role filter
async function getAllUsers(req, res, next) {
  try {
    const { role } = req.query;
    const filter = role ? { role } : {};
    
    const users = await User.find(filter).select('-passwordHash');
    res.json({ success: true, data: users });
  } catch (err) {
    next(err);
  }
}

// Custom getUser - allow open access for candidate review
async function getUserProfile(req, res, next) {
  try {
    const { id } = req.params;
    
    const user = await User.findById(id).select('-passwordHash');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
}

// Custom updateUser - allow open access for profile updates
async function updateUserProfile(req, res, next) {
  try {
    const { id } = req.params;
    const requestingUser = req.user;
    
    // Don't allow non-admin users to change role or approval status
    if (!requestingUser || requestingUser.role !== 'admin') {
      delete req.body.role;
      delete req.body.isApproved;
      delete req.body.approvedAt;
    }
    
    const user = await User.findByIdAndUpdate(id, req.body, { new: true }).select('-passwordHash');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createUser: createOne(User),
  getUsers: getAll(User),
  getUser: getUserProfile,
  updateUser: updateUserProfile,
  deleteUser: deleteOne(User),
  approveUser,
  setBasicInfoFlag,
  getAllUsers,
};