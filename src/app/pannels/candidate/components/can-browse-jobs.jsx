import { NavLink } from "react-router-dom";
import { publicUser } from "../../../../globals/route-names";
import JobZImage from "../../../common/jobz-img";
import SectionRecordsFilter from "../../public-user/sections/common/section-records-filter";
import SectionPagination from "../../public-user/sections/common/section-pagination";
import { useEffect, useState } from "react";
import { loadScript } from "../../../../globals/constants";
import { jobService } from "../../../../services/jobService";
import { applicationService } from "../../../../services/applicationService";
import authService from "../../../../services/authService";

function CanBrowseJobsPage() {
    const [jobs, setJobs] = useState([]);
    const [filteredJobs, setFilteredJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [appliedJobs, setAppliedJobs] = useState(new Set());
    const [roleFilter, setRoleFilter] = useState('');
    const [availableRoles, setAvailableRoles] = useState([]);

    const _filterConfig = {
        prefix: "Available",
        type: "jobs",
        total: filteredJobs.length.toString(),
        showRange: false,
        showingUpto: ""
    }

    useEffect(() => {
        if (roleFilter) {
            const filtered = jobs.filter(job => 
                job.title?.toLowerCase().includes(roleFilter.toLowerCase()) ||
                job.tags?.some(tag => tag.toLowerCase().includes(roleFilter.toLowerCase()))
            );
            setFilteredJobs(filtered);
        } else {
            setFilteredJobs(jobs);
        }
    }, [jobs, roleFilter]);

    useEffect(() => {
        loadScript("js/custom.js");
        fetchJobs();
        fetchAppliedJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            setLoading(true);
            const result = await jobService.getJobs();
            if (result.success) {
                const jobsData = result.jobs || [];
                setJobs(jobsData);
                
                // Extract unique roles from job titles and tags
                const roles = new Set();
                jobsData.forEach(job => {
                    if (job.title) {
                        const titleWords = job.title.toLowerCase().split(' ');
                        titleWords.forEach(word => {
                            if (word.length > 3) roles.add(word);
                        });
                    }
                    if (job.tags) {
                        job.tags.forEach(tag => roles.add(tag.toLowerCase()));
                    }
                });
                setAvailableRoles(Array.from(roles).sort());
            } else {
                setError(result.message);
            }
        } catch (err) {
            setError('Failed to fetch jobs');
        } finally {
            setLoading(false);
        }
    };

    const fetchAppliedJobs = async () => {
        try {
            const user = authService.getStoredUser();
            if (user) {
                const result = await applicationService.getApplications({ candidate: user._id });
                if (result.success) {
                    const appliedJobIds = new Set(
                        result.applications?.map(app => app.job?._id || app.job) || []
                    );
                    setAppliedJobs(appliedJobIds);
                }
            }
        } catch (err) {
            console.error('Failed to fetch applied jobs:', err);
        }
    };

    const handleApply = async (jobId) => {
        try {
            const user = authService.getStoredUser();
            if (!user) {
                alert('Please login to apply for jobs');
                return;
            }
            
            const result = await applicationService.applyForJob(jobId, { candidateId: user._id });
            if (result.success) {
                setAppliedJobs(prev => new Set([...prev, jobId]));
                alert('Application submitted successfully!');
            } else {
                alert(result.message || 'Failed to apply for job');
            }
        } catch (error) {
            alert('Error applying for job');
        }
    };

    return (
        <>
            <div className="twm-right-section-panel candidate-save-job site-bg-gray">
                <div className="twm-jobs-filter-wrap mb-3">
                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <SectionRecordsFilter _config={_filterConfig} />
                        </div>
                        <div className="col-md-6">
                            <div className="twm-filter-right">
                                <select 
                                    className="form-select"
                                    value={roleFilter}
                                    onChange={(e) => setRoleFilter(e.target.value)}
                                >
                                    <option value="">All Roles</option>
                                    {availableRoles.map(role => (
                                        <option key={role} value={role}>
                                            {role.charAt(0).toUpperCase() + role.slice(1)}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="twm-jobs-list-wrap">
                    {loading ? (
                        <div className="text-center p-4">
                            <div className="spinner-border" role="status">
                                <span className="sr-only">Loading...</span>
                            </div>
                        </div>
                    ) : error ? (
                        <div className="alert alert-danger" role="alert">
                            {error}
                        </div>
                    ) : filteredJobs.length === 0 ? (
                        <div className="text-center p-4">
                            <p>No job openings available at the moment.</p>
                        </div>
                    ) : (
                        <ul>
                            {filteredJobs.map((job) => (
                                <li key={job._id}>
                                    <div className="twm-jobs-list-style1 mb-5">
                                        <div className="twm-media">
                                            <JobZImage src="images/jobs-company/pic1.jpg" alt="#" />
                                        </div>
                                        <div className="twm-mid-content">
                                            <NavLink
                                                to={publicUser.jobs.DETAIL1}
                                                className="twm-job-title"
                                            >
                                                <h4>
                                                    {job.title}
                                                    <span className="twm-job-post-duration">
                                                        / {new Date(job.createdAt).toLocaleDateString()}
                                                    </span>
                                                </h4>
                                            </NavLink>
                                            <p className="twm-candidate-address">
                                                <i className="feather-map-pin" /> {job.location}
                                            </p>
                                            <span className="twm-job-websites site-text-primary">
                                                {job.company}
                                            </span>
                                            <p className="twm-job-description mt-2 text-muted">
                                                {job.description && job.description.trim() 
                                                    ? (job.description.length > 150 
                                                        ? job.description.substring(0, 150) + '...' 
                                                        : job.description)
                                                    : 'No description available'}
                                            </p>
                                            {job.tags && job.tags.length > 0 && (
                                                <div className="twm-job-tags mt-2">
                                                    {job.tags.slice(0, 3).map((tag, index) => (
                                                        <span key={index} className="badge bg-light text-dark me-1">
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                        
                                        <div className="twm-right-content">
                                            <div className="twm-jobs-category mb-2">
                                                <span className="twm-bg-blue">
                                                    {job.jobType || job.tags?.[0] || 'Job'}
                                                </span>
                                            </div>

                                            <div className="twm-jobs-amount mb-2">
                                                <strong>
                                                    {job.salaryMin && job.salaryMax 
                                                        ? `₹${job.salaryMin} - ₹${job.salaryMax}` 
                                                        : 'Salary not specified'}
                                                </strong>
                                            </div>

                                            {job.experience && (
                                                <div className="twm-job-experience mb-2">
                                                    <small className="text-muted">
                                                        <i className="fa fa-briefcase"></i> {job.experience}
                                                    </small>
                                                </div>
                                            )}

                                            {job.education && (
                                                <div className="twm-job-education mb-2">
                                                    <small className="text-muted">
                                                        <i className="fa fa-graduation-cap"></i> {job.education}
                                                    </small>
                                                </div>
                                            )}

                                            <div className="twm-job-posted mb-2">
                                                <small className="text-muted">
                                                    <i className="fa fa-clock"></i> Posted {new Date(job.createdAt).toLocaleDateString()}
                                                </small>
                                            </div>

                                            <div className="twm-job-self-bottom mt-3">
                                                {appliedJobs.has(job._id) ? (
                                                    <button 
                                                        className="site-button-secondry"
                                                        disabled
                                                    >
                                                        <i className="fa fa-check"></i> Applied
                                                    </button>
                                                ) : (
                                                    <button 
                                                        className="site-button"
                                                        onClick={() => handleApply(job._id)}
                                                    >
                                                        <i className="fa fa-paper-plane"></i> Apply Now
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <SectionPagination />
            </div>
        </>
    );
}

export default CanBrowseJobsPage;