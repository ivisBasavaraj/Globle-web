// createAdmin.js - Script to create an admin user
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const bcrypt = require('bcrypt');
const mongoose = require('mongoose');
const User = require('./models/User');

async function createAdmin() {
  try {
    // Connect to MongoDB
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/tale_global';
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'admin@taleglobal.com' });
    if (existingAdmin) {
      console.log('Admin user already exists!');
      console.log('Email: admin@taleglobal.com');
      console.log('Password: admin123');
      process.exit(0);
    }

    // Create admin user
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash('admin123', saltRounds);

    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@taleglobal.com',
      role: 'admin',
      passwordHash: passwordHash,
      isActive: true,
      hasBasicInfo: true,
      isApproved: true,
      approvedAt: new Date()
    });

    console.log('Admin user created successfully!');
    console.log('Email: admin@taleglobal.com');
    console.log('Password: admin123');
    console.log('Role: admin');

    // Also create test candidate and employer users
    const candidatePasswordHash = await bcrypt.hash('candidate123', saltRounds);
    const candidateUser = await User.create({
      name: 'Test Candidate',
      email: 'candidate@taleglobal.com',
      role: 'candidate',
      passwordHash: candidatePasswordHash,
      isActive: true,
      hasBasicInfo: true,
      isApproved: true,
      approvedAt: new Date()
    });

    const employerPasswordHash = await bcrypt.hash('employer123', saltRounds);
    const employerUser = await User.create({
      name: 'Test Employer',
      email: 'employer@taleglobal.com',
      role: 'employer',
      passwordHash: employerPasswordHash,
      isActive: true,
      hasBasicInfo: true,
      isApproved: true,
      approvedAt: new Date()
    });

    console.log('\nTest users created:');
    console.log('Candidate - Email: candidate@taleglobal.com, Password: candidate123');
    console.log('Employer - Email: employer@taleglobal.com, Password: employer123');

  } catch (error) {
    console.error('Error creating admin user:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\nDisconnected from MongoDB');
    process.exit(0);
  }
}

createAdmin();