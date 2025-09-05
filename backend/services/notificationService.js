const Notification = require('../models/Notification');

class NotificationService {
  static async createNotification(data) {
    try {
      const notification = new Notification(data);
      await notification.save();
      return notification;
    } catch (error) {
      console.error('Error creating notification:', error);
      throw error;
    }
  }

  static async notifyApplicationStatus(application, status) {
    const messages = {
      review: 'Your application is under review',
      interview: 'You have been shortlisted for interview',
      offer: 'Congratulations! You have received a job offer',
      rejected: 'Your application has been rejected'
    };

    if (messages[status]) {
      await this.createNotification({
        recipient: application.candidate,
        recipientRole: 'candidate',
        title: 'Application Update',
        message: messages[status],
        type: 'application',
        relatedId: application._id,
        relatedModel: 'Application'
      });
    }
  }

  static async notifyNewApplication(application, employerId) {
    await this.createNotification({
      recipient: employerId,
      recipientRole: 'employer',
      title: 'New Job Application',
      message: `New application received for ${application.job?.title}`,
      type: 'application',
      relatedId: application._id,
      relatedModel: 'Application'
    });
  }

  static async notifyJobPosted(job, adminIds) {
    for (const adminId of adminIds) {
      await this.createNotification({
        recipient: adminId,
        recipientRole: 'admin',
        title: 'New Job Posted',
        message: `New job "${job.title}" posted by ${job.company}`,
        type: 'job',
        relatedId: job._id,
        relatedModel: 'Job'
      });
    }
  }
}

module.exports = NotificationService;