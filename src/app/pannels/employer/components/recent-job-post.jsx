import React, { useState, useEffect } from 'react';
import { useAuth } from '../../../../hooks/useAuth';
import { jobService } from '../../../../services/jobService';
import { applicationService } from '../../../../services/applicationService';

const RecentJobPosts = () => {
  const { user } = useAuth();
  const [recentJobs, setRecentJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      fetchRecentJobs();
    }
  }, [user]);

  const fetchRecentJobs = async () => {
    try {
      setLoading(true);
      const result = await jobService.getEmployerJobs(user.id);
      
      if (result.success) {
        const jobs = result.jobs || [];
        
        // Get recent jobs (last 5) and fetch application counts
        const recentJobsWithApps = await Promise.all(
          jobs
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 5)
            .map(async (job) => {
              try {
                const appsResult = await applicationService.getJobApplications(job._id);
                const applicationCount = appsResult.success ? (appsResult.applications || []).length : 0;
                
                return {
                  ...job,
                  applicationCount,
                  posted: formatDate(job.createdAt)
                };
              } catch (error) {
                return {
                  ...job,
                  applicationCount: 0,
                  posted: formatDate(job.createdAt)
                };
              }
            })
        );
        
        setRecentJobs(recentJobsWithApps);
      }
    } catch (error) {
      console.error('Failed to fetch recent jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Unknown';
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} week${Math.ceil(diffDays / 7) > 1 ? 's' : ''} ago`;
    return `${Math.ceil(diffDays / 30)} month${Math.ceil(diffDays / 30) > 1 ? 's' : ''} ago`;
  };

  if (loading) {
    return (
      <div className="col-lg-12 col-md-12 mb-4">
        <div className="panel panel-default">
          <div className="panel-heading wt-panel-heading p-a20">
            <h4 className="panel-tittle m-a0">Recent Job Posts</h4>
            <p className="text-muted">Your latest job postings</p>
          </div>
          <div className="panel-body wt-panel-body bg-white">
            <div className="text-center py-4">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="col-lg-12 col-md-12 mb-4">
      <div className="panel panel-default">
        <div className="panel-heading wt-panel-heading p-a20">
          <h4 className="panel-tittle m-a0">Recent Job Posts</h4>
          <p className="text-muted">Your latest job postings</p>
        </div>
        <div className="panel-body wt-panel-body bg-white">
          {recentJobs.length > 0 ? (
            recentJobs.map((job, index) => (
              <div
                key={job._id || index}
                className="d-flex justify-content-between align-items-center border rounded p-3 mb-3"
              >
                <div>
                  <h5 className="mb-1">{job.title}</h5>
                  <p className="mb-0 text-muted">
                    {job.applicationCount} applications • Posted {job.posted}
                  </p>
                </div>
                <div className="text-end">
                  <span
                    className={`badge ${
                      job.isPublished ? 'bg-success' : 'bg-warning'
                    }`}
                  >
                    {job.isPublished ? 'Active' : 'Draft'}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-4">
              <i className="fas fa-briefcase fa-3x text-muted mb-3"></i>
              <h5>No recent job posts</h5>
              <p className="text-muted">Start posting jobs to see them here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecentJobPosts;