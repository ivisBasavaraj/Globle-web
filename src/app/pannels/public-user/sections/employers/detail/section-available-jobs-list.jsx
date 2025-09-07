import { NavLink } from "react-router-dom";
import JobZImage from "../../../../../common/jobz-img";
import { publicUser } from "../../../../../../globals/route-names";
import { useState, useEffect } from "react";
import { jobService } from "../../../../../../services/jobService";

function SectionAvailableJobsList({ employerId }) {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (employerId) {
            fetchEmployerJobs();
        }
    }, [employerId]);

    const fetchEmployerJobs = async () => {
        try {
            setLoading(true);
            const result = await jobService.getEmployerJobs(employerId);
            
            if (result.success) {
                // Only show published jobs
                const publishedJobs = (result.jobs || []).filter(job => job.isPublished);
                setJobs(publishedJobs);
                setError('');
            } else {
                setError(result.message || 'Failed to fetch jobs');
                setJobs([]);
            }
        } catch (err) {
            setError('Network error occurred while fetching jobs');
            console.error('Employer jobs fetch error:', err);
            setJobs([]);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return `${diffDays} days ago`;
    };

    const formatSalary = (salaryMin, salaryMax) => {
        if (!salaryMin && !salaryMax) return 'Salary not specified';
        if (salaryMin && salaryMax) return `₹${salaryMin} - ₹${salaryMax}`;
        if (salaryMin) return `₹${salaryMin}+`;
        return `Up to ₹${salaryMax}`;
    };

    if (loading) {
        return (
            <div className="section-full p-t120 p-b90 site-bg-gray">
                <div className="container">
                    <h4 className="twm-s-title">Available Jobs</h4>
                    <div className="text-center py-4">
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading jobs...</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="section-full p-t120 p-b90 site-bg-gray">
            <div className="container">
                <h4 className="twm-s-title">Available Jobs</h4>
                
                {error ? (
                    <div className="alert alert-danger" role="alert">
                        <i className="fas fa-exclamation-triangle me-2"></i>
                        {error}
                    </div>
                ) : jobs.length > 0 ? (
                    <div className="twm-jobs-list-wrap">
                        <ul>
                            {jobs.map((job) => (
                                <li key={job._id}>
                                    <div className="twm-jobs-list-style1 mb-5">
                                        <div className="twm-media">
                                            <JobZImage src="images/jobs-company/pic1.jpg" alt={job.company} />
                                        </div>
                                        <div className="twm-mid-content">
                                            <NavLink to={`${publicUser.jobs.DETAIL1}/${job._id}`} className="twm-job-title">
                                                <h4>{job.title}<span className="twm-job-post-duration">/ {formatDate(job.createdAt)}</span></h4>
                                            </NavLink>
                                            <p className="twm-job-address">{job.location || 'Location not specified'}</p>
                                        </div>
                                        <div className="twm-right-content">
                                            <div className="twm-jobs-category green">
                                                <span className="twm-bg-green">Active</span>
                                            </div>
                                            <div className="twm-jobs-amount">
                                                {formatSalary(job.salaryMin, job.salaryMax)} 
                                                <span>/ Month</span>
                                            </div>
                                            <NavLink to={`${publicUser.jobs.DETAIL1}/${job._id}`} className="twm-jobs-browse site-text-primary">
                                                Browse Job
                                            </NavLink>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                ) : (
                    <div className="text-center py-5">
                        <i className="fas fa-briefcase fa-3x text-muted mb-3"></i>
                        <h5>No jobs available</h5>
                        <p className="text-muted">This company hasn't posted any jobs yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default SectionAvailableJobsList;