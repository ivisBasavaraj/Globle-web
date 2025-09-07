// controllers/adminController.js
const User = require('../models/User');
const Job = require('../models/Job');
const Application = require('../models/Application');
const mongoose = require('mongoose');

/**
 * Get dashboard statistics
 */
const getDashboardStats = async (req, res) => {
  try {
    // Get counts for different entities
    const [
      totalCandidates,
      totalEmployers,
      totalJobs,
      totalApplications,
      pendingApprovals,
      activeJobs,
      newRegistrationsThisMonth
    ] = await Promise.all([
      User.countDocuments({ role: 'candidate' }),
      User.countDocuments({ role: 'employer' }),
      Job.countDocuments(),
      Application.countDocuments(),
      User.countDocuments({ role: 'employer', isApproved: false }),
      Job.countDocuments({ isPublished: true }),
      User.countDocuments({
        createdAt: {
          $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
        }
      })
    ]);

    // Calculate monthly growth (simplified)
    const lastMonth = new Date();
    lastMonth.setMonth(lastMonth.getMonth() - 1);
    
    const lastMonthRegistrations = await User.countDocuments({
      createdAt: {
        $gte: new Date(lastMonth.getFullYear(), lastMonth.getMonth(), 1),
        $lt: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
      }
    });

    const monthlyGrowth = lastMonthRegistrations > 0 
      ? ((newRegistrationsThisMonth - lastMonthRegistrations) / lastMonthRegistrations * 100).toFixed(1)
      : 0;

    const stats = {
      totalCandidates,
      totalEmployers,
      totalJobs,
      totalApplications,
      pendingApprovals,
      activeJobs,
      newRegistrations: newRegistrationsThisMonth,
      monthlyGrowth: parseFloat(monthlyGrowth)
    };

    res.json({
      success: true,
      stats: stats
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard statistics'
    });
  }
};

/**
 * Get all candidates with pagination and filters
 */
const getCandidates = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, search } = req.query;
    const skip = (page - 1) * limit;

    // Build filter query
    const filter = { role: 'candidate' };
    
    if (status) {
      if (status === 'active') filter.isActive = true;
      if (status === 'inactive') filter.isActive = false;
      if (status === 'pending') filter.isApproved = false;
      if (status === 'approved') filter.isApproved = true;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const [candidates, total] = await Promise.all([
      User.find(filter)
        .select('name email mobile resumeHeadline location isActive isApproved createdAt')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      User.countDocuments(filter)
    ]);

    res.json({
      success: true,
      candidates: candidates,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get candidates error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch candidates'
    });
  }
};

/**
 * Get all employers with pagination and filters
 */
const getEmployers = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, search } = req.query;
    const skip = (page - 1) * limit;

    // Build filter query
    const filter = { role: 'employer' };
    
    if (status) {
      if (status === 'active') filter.isActive = true;
      if (status === 'inactive') filter.isActive = false;
      if (status === 'pending') filter.isApproved = false;
      if (status === 'approved') filter.isApproved = true;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const [employers, total] = await Promise.all([
      User.find(filter)
        .select('name email mobile isActive isApproved createdAt')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      User.countDocuments(filter)
    ]);

    res.json({
      success: true,
      employers: employers,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get employers error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch employers'
    });
  }
};

/**
 * Get all jobs with pagination and filters
 */
const getJobs = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, search } = req.query;
    const skip = (page - 1) * limit;

    // Build filter query
    const filter = {};
    
    if (status) {
      if (status === 'published') filter.isPublished = true;
      if (status === 'unpublished') filter.isPublished = false;
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } }
      ];
    }

    const [jobs, total] = await Promise.all([
      Job.find(filter)
        .populate('employer', 'name email')
        .select('title company location salaryMin salaryMax isPublished createdAt')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Job.countDocuments(filter)
    ]);

    res.json({
      success: true,
      jobs: jobs,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get jobs error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch jobs'
    });
  }
};

/**
 * Get all applications with pagination and filters
 */
const getApplications = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, search } = req.query;
    const skip = (page - 1) * limit;

    // Build filter query
    const filter = {};
    
    if (status) {
      filter.status = status;
    }

    const [applications, total] = await Promise.all([
      Application.find(filter)
        .populate('candidate', 'name email')
        .populate('job', 'title company')
        .select('status createdAt coverLetter')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Application.countDocuments(filter)
    ]);

    res.json({
      success: true,
      applications: applications,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get applications error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch applications'
    });
  }
};

/**
 * Get application trends data for charts
 */
const getApplicationTrends = async (req, res) => {
  try {
    const { period = '6months' } = req.query;
    
    // Calculate date range based on period
    const now = new Date();
    let startDate;
    let groupBy;
    
    switch (period) {
      case '6months':
        startDate = new Date(now.getFullYear(), now.getMonth() - 5, 1);
        groupBy = { $dateToString: { format: "%Y-%m", date: "$createdAt" } };
        break;
      case '12months':
        startDate = new Date(now.getFullYear() - 1, now.getMonth(), 1);
        groupBy = { $dateToString: { format: "%Y-%m", date: "$createdAt" } };
        break;
      case '30days':
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        groupBy = { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } };
        break;
      default:
        startDate = new Date(now.getFullYear(), now.getMonth() - 5, 1);
        groupBy = { $dateToString: { format: "%Y-%m", date: "$createdAt" } };
    }

    // Get application trends
    const applicationTrends = await Application.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: groupBy,
          count: { $sum: 1 }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);

    // Get active employers trends (employers who posted jobs)
    const employerTrends = await Job.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: {
            period: groupBy,
            employer: "$employer"
          }
        }
      },
      {
        $group: {
          _id: "$_id.period",
          count: { $sum: 1 }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);

    // Format data for charts
    const formatTrendData = (data, period) => {
      const labels = [];
      const values = [];
      
      if (period === '6months' || period === '12months') {
        // Generate month labels
        const months = [];
        const monthCount = period === '6months' ? 6 : 12;
        
        for (let i = monthCount - 1; i >= 0; i--) {
          const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
          const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
          const monthLabel = date.toLocaleDateString('en-US', { month: 'short' });
          
          months.push({ key: monthKey, label: monthLabel });
        }
        
        months.forEach(month => {
          labels.push(month.label);
          const found = data.find(item => item._id === month.key);
          values.push(found ? found.count : 0);
        });
      }
      
      return { labels, values };
    };

    const applicationData = formatTrendData(applicationTrends, period);
    const employerData = formatTrendData(employerTrends, period);

    res.json({
      success: true,
      trends: {
        labels: applicationData.labels,
        applications: applicationData.values,
        activeEmployers: employerData.values
      }
    });
  } catch (error) {
    console.error('Application trends error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch application trends'
    });
  }
};

/**
 * Get most active employers data for pie chart
 */
const getMostActiveEmployers = async (req, res) => {
  try {
    const { limit = 5 } = req.query;

    // Get employers with most applications received
    const activeEmployers = await Application.aggregate([
      {
        $lookup: {
          from: 'jobs',
          localField: 'job',
          foreignField: '_id',
          as: 'jobInfo'
        }
      },
      {
        $unwind: '$jobInfo'
      },
      {
        $lookup: {
          from: 'users',
          localField: 'jobInfo.employer',
          foreignField: '_id',
          as: 'employerInfo'
        }
      },
      {
        $unwind: '$employerInfo'
      },
      {
        $group: {
          _id: '$jobInfo.employer',
          name: { $first: '$employerInfo.name' },
          companyName: { $first: '$jobInfo.company' },
          applications: { $sum: 1 }
        }
      },
      {
        $sort: { applications: -1 }
      },
      {
        $limit: parseInt(limit)
      }
    ]);

    // Add colors for pie chart
    const colors = ['#4e73df', '#1cc88a', '#36b9cc', '#f6c23e', '#e74a3b', '#858796', '#5a5c69'];
    
    const formattedData = activeEmployers.map((employer, index) => ({
      name: employer.companyName || employer.name,
      applications: employer.applications,
      color: colors[index % colors.length]
    }));

    res.json({
      success: true,
      employers: formattedData
    });
  } catch (error) {
    console.error('Most active employers error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch most active employers'
    });
  }
};

/**
 * Get comprehensive analytics data
 */
const getAnalytics = async (req, res) => {
  try {
    const { range = 'month' } = req.query;
    
    // This is a placeholder for more comprehensive analytics
    // You can expand this based on specific requirements
    
    res.json({
      success: true,
      data: {
        message: 'Comprehensive analytics endpoint - implement based on specific requirements'
      }
    });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch analytics'
    });
  }
};

/**
 * Get activity logs (placeholder)
 */
const getActivityLogs = async (req, res) => {
  try {
    // This would typically come from a separate ActivityLog model
    // For now, return recent user registrations as activity
    
    const recentActivity = await User.find()
      .select('name email role createdAt')
      .sort({ createdAt: -1 })
      .limit(20);

    const logs = recentActivity.map(user => ({
      id: user._id,
      action: 'User Registration',
      user: user.name,
      details: `New ${user.role} registered: ${user.email}`,
      timestamp: user.createdAt
    }));

    res.json({
      success: true,
      data: logs,
      pagination: {
        total: logs.length,
        page: 1,
        limit: 20
      }
    });
  } catch (error) {
    console.error('Activity logs error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch activity logs'
    });
  }
};

/**
 * Get system settings (placeholder)
 */
const getSettings = async (req, res) => {
  try {
    // This would typically come from a Settings model
    const settings = {
      siteName: 'TaleGlobal',
      maintenanceMode: false,
      registrationEnabled: true,
      emailNotifications: true,
      maxFileSize: '5MB',
      allowedFileTypes: ['pdf', 'doc', 'docx']
    };

    res.json({
      success: true,
      data: settings
    });
  } catch (error) {
    console.error('Get settings error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch settings'
    });
  }
};

/**
 * Update system settings (placeholder)
 */
const updateSettings = async (req, res) => {
  try {
    const settings = req.body;
    
    // This would typically update a Settings model
    // For now, just return the received settings
    
    res.json({
      success: true,
      data: settings,
      message: 'Settings updated successfully'
    });
  } catch (error) {
    console.error('Update settings error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update settings'
    });
  }
};

/**
 * Approve/reject employer
 */
const approveEmployer = async (req, res) => {
  try {
    const { id } = req.params;
    const { approved } = req.body;

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    if (user.role !== 'employer') {
      return res.status(400).json({
        success: false,
        message: 'User is not an employer'
      });
    }

    user.isApproved = approved;
    if (approved) {
      user.approvedAt = new Date();
    }

    await user.save();

    res.json({
      success: true,
      message: `Employer ${approved ? 'approved' : 'rejected'} successfully`
    });
  } catch (error) {
    console.error('Approve employer error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update employer approval status'
    });
  }
};

/**
 * Delete user (admin only)
 */
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Don't allow deleting other admins
    if (user.role === 'admin') {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete admin users'
      });
    }

    // If employer, also delete their jobs and related applications
    if (user.role === 'employer') {
      const jobs = await Job.find({ employer: id });
      const jobIds = jobs.map(job => job._id);
      
      // Delete applications for these jobs
      await Application.deleteMany({ job: { $in: jobIds } });
      
      // Delete jobs
      await Job.deleteMany({ employer: id });
    }

    // If candidate, delete their applications
    if (user.role === 'candidate') {
      await Application.deleteMany({ candidate: id });
    }

    // Delete the user
    await User.findByIdAndDelete(id);

    res.json({
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete user'
    });
  }
};

module.exports = {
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
};