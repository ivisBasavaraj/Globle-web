// controllers/applicationController.js
const Application = require('../models/Application');
const Job = require('../models/Job');
const NotificationService = require('../services/notificationService');
const { createOne, getAll, getOne, updateOne, deleteOne } = require('./crudFactory');

// Custom getApplications with employer and candidate filtering
const getApplications = async (req, res) => {
  try {
    const { employer, candidate, ...otherFilters } = req.query;
    let filter = {};
    
    // If employer filter is provided, find applications for jobs posted by that employer
    if (employer) {
      const employerJobs = await Job.find({ employer }).select('_id');
      const jobIds = employerJobs.map(job => job._id);
      filter.job = { $in: jobIds };
    }
    
    // If candidate filter is provided, filter by candidate
    if (candidate) {
      filter.candidate = candidate;
    }
    
    // Add other filters
    Object.keys(otherFilters).forEach(key => {
      if (otherFilters[key]) {
        filter[key] = otherFilters[key];
      }
    });
    
    const applications = await Application.find(filter)
      .populate('candidate', 'name email')
      .populate('job', 'title company location salaryMin salaryMax')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      data: applications,
      count: applications.length
    });
  } catch (error) {
    console.error('Error fetching applications:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Custom create with notifications
const createApplication = async (req, res) => {
  try {
    const application = await Application.create(req.body);
    const populatedApp = await Application.findById(application._id)
      .populate('candidate', 'name email')
      .populate('job', 'title company employer');
    
    // Notify employer
    if (populatedApp.job && populatedApp.job.employer) {
      await NotificationService.notifyNewApplication(populatedApp, populatedApp.job.employer);
    }
    
    res.status(201).json({ success: true, data: populatedApp });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Custom update with notifications
const updateApplication = async (req, res) => {
  try {
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('candidate job');
    
    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }
    
    // Notify candidate of status change
    if (req.body.status && application.candidate) {
      await NotificationService.notifyApplicationStatus(application, req.body.status);
    }
    
    res.status(200).json({ success: true, data: application });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

module.exports = {
  createApplication,
  getApplications,
  getApplication: getOne(Application),
  updateApplication,
  deleteApplication: deleteOne(Application),
};