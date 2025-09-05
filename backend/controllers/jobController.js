// controllers/jobController.js
const Job = require('../models/Job');
const { createOne, getAll, getOne, updateOne, deleteOne } = require('./crudFactory');

// Custom getJobs with employer filtering
const getJobs = async (req, res) => {
  try {
    const { employer, ...otherFilters } = req.query;
    let filter = {};
    
    // Add employer filter if provided
    if (employer) {
      filter.employer = employer;
    }
    
    // Add other filters
    Object.keys(otherFilters).forEach(key => {
      if (otherFilters[key]) {
        filter[key] = otherFilters[key];
      }
    });
    
    const jobs = await Job.find(filter).populate('employer', 'name email').sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      data: jobs,
      count: jobs.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Check if employer can post jobs
const canPostJobs = async (req, res) => {
  try {
    const User = require('../models/User');
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        canPost: false,
        message: 'User not found'
      });
    }
    
    const canPost = user.isApproved && user.hasBasicInfo;
    
    res.json({
      success: true,
      canPost,
      message: canPost ? 'You can post jobs' : 'Please complete your profile and wait for admin approval'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      canPost: false,
      message: error.message
    });
  }
};

// Custom createJob with approval check
const createJobWithApproval = async (req, res) => {
  try {
    const User = require('../models/User');
    const user = await User.findById(req.user.id);
    
    if (!user || !user.isApproved || !user.hasBasicInfo) {
      return res.status(403).json({
        success: false,
        message: 'Please complete your profile and wait for admin approval before posting jobs'
      });
    }
    
    const jobData = {
      ...req.body,
      employer: req.user.id
    };
    
    const job = await Job.create(jobData);
    
    res.status(201).json({
      success: true,
      data: job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createJob: createJobWithApproval,
  getJobs,
  getJob: getOne(Job),
  updateJob: updateOne(Job),
  deleteJob: deleteOne(Job),
  canPostJobs,
};