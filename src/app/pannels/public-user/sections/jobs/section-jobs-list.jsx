import JobZImage from "../../../../common/jobz-img";
import { NavLink } from "react-router-dom";
import { publicUser } from "../../../../../globals/route-names";
import SectionPagination from "../common/section-pagination";
import { useState, useEffect } from "react";
import { jobService } from "../../../../../services/jobService";

function SectionJobsList() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [pagination, setPagination] = useState({});

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            setLoading(true);
            const result = await jobService.getJobs({ limit: 10, page: 1 });
            
            if (result.success) {
                setJobs(result.jobs || []);
                setPagination(result.pagination || {});
                setError('');
            } else {
                setError(result.message || 'Failed to fetch jobs');
                setJobs([]);
            }
        } catch (err) {
            setError('Network error occurred while fetching jobs');
            console.error('Jobs fetch error:', err);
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
            <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading jobs...</span>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="alert alert-danger" role="alert">
                <i className="fas fa-exclamation-triangle me-2"></i>
                {error}
            </div>
        );
    }

    if (jobs.length === 0) {
        return (
            <div className="text-center py-5">
                <i className="fas fa-briefcase fa-3x text-muted mb-3"></i>
                <h5>No jobs available</h5>
                <p className="text-muted">Check back later for new opportunities!</p>
            </div>
        );
    }

    return (
        <>
            <div>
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
                                        <span className="twm-job-websites site-text-primary">{job.company}</span>
                                    </div>
                                    <div className="twm-right-content">
                                        <div className="twm-jobs-category green">
                                            <span className={job.isPublished ? "twm-bg-green" : "twm-bg-golden"}>
                                                {job.isPublished ? "Active" : "Draft"}
                                            </span>
                                        </div>
                                        <div className="twm-jobs-amount">
                                            {formatSalary(job.salaryMin, job.salaryMax)} 
                                            <span>/ Month</span>
                                        </div>
                                        <NavLink to={`${publicUser.jobs.DETAIL1}/${job._id}`} className="twm-jobs-browse site-text-primary">Browse Job</NavLink>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                <SectionPagination />
            </div>
        </>
    )
}

export default SectionJobsList;