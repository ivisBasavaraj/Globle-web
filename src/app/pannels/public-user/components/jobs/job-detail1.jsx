import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { loadScript } from "../../../../../globals/constants";
import JobZImage from "../../../../common/jobz-img";
import ApplyJobPopup from "../../../../common/popups/popup-apply-job";
import SectionJobLocation from "../../sections/jobs/detail/section-job-location";
import SectionOfficePhotos1 from "../../sections/common/section-office-photos1";
import SectionOfficeVideo1 from "../../sections/common/section-office-video1";
import SectionShareProfile from "../../sections/common/section-share-profile";
import SectionJobsSidebar2 from "../../sections/jobs/sidebar/section-jobs-sidebar2";
import { jobService } from "../../../../../services/jobService";

function JobDetail1Page() {
    const { jobId } = useParams();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const sidebarConfig = {
        showJobInfo: true
    }

    useEffect(() => {
        loadScript("js/custom.js");
        if (jobId) {
            fetchJobDetails();
        }
    }, [jobId]);

    const fetchJobDetails = async () => {
        try {
            setLoading(true);
            const result = await jobService.getJob(jobId);
            
            if (result.success) {
                setJob(result.job);
                setError('');
            } else {
                setError(result.message || 'Failed to fetch job details');
            }
        } catch (err) {
            setError('Network error occurred while fetching job details');
            console.error('Job detail fetch error:', err);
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
            <div className="section-full p-t120 p-b90 bg-white">
                <div className="container">
                    <div className="text-center py-5">
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading job details...</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (error || !job) {
        return (
            <div className="section-full p-t120 p-b90 bg-white">
                <div className="container">
                    <div className="alert alert-danger" role="alert">
                        <i className="fas fa-exclamation-triangle me-2"></i>
                        {error || 'Job not found'}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="section-full p-t120 p-b90 bg-white">
                <div className="container">
                    {/* BLOG SECTION START */}
                    <div className="section-content">
                        <div className="row d-flex justify-content-center">
                            <div className="col-lg-8 col-md-12">
                                {/* Job detail START */}
                                <div className="cabdidate-de-info">
                                    <div className="twm-job-self-wrap">
                                        <div className="twm-job-self-info">
                                            <div className="twm-job-self-top">
                                                <div className="twm-media-bg">
                                                    <JobZImage src="images/job-detail-bg.jpg" alt="#" />
                                                    <div className="twm-jobs-category green">
                                                        <span className={job.isPublished ? "twm-bg-green" : "twm-bg-golden"}>
                                                            {job.isPublished ? "Active" : "Draft"}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="twm-mid-content">
                                                    <div className="twm-media">
                                                        <JobZImage
                                                            src="images/jobs-company/pic1.jpg"
                                                            alt={job.company}
                                                        />
                                                    </div>

                                                    <h4 className="twm-job-title">
                                                        {job.title}
                                                        <span className="twm-job-post-duration">
                                                            / {formatDate(job.createdAt)}
                                                        </span>
                                                    </h4>
                                                    
                                                    {job.location && (
                                                        <p className="twm-job-address">
                                                            <i className="feather-map-pin" />
                                                            {job.location}
                                                        </p>
                                                    )}
                                                    
                                                    <div className="twm-job-self-mid">
                                                        <div className="twm-job-self-mid-left">
                                                            <span className="twm-job-websites site-text-primary">
                                                                {job.company}
                                                            </span>
                                                            <div className="twm-jobs-amount">
                                                                {formatSalary(job.salaryMin, job.salaryMax)} 
                                                                <span> / Month</span>
                                                            </div>
                                                        </div>
                                                        {job.applicationDeadline && (
                                                            <div className="twm-job-apllication-area">
                                                                Application ends:
                                                                <span className="twm-job-apllication-date">
                                                                    {new Date(job.applicationDeadline).toLocaleDateString()}
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>
                                                    
                                                    <div className="twm-job-self-bottom">
                                                        <a
                                                            className="site-button"
                                                            data-bs-toggle="modal"
                                                            href="#apply_job_popup"
                                                            role="button"
                                                        >
                                                            Apply Now
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <h4 className="twm-s-title">Job Description:</h4>
                                    <div dangerouslySetInnerHTML={{ 
                                        __html: job.description || 'No description available for this job.' 
                                    }} />

                                    {job.requirements && job.requirements.length > 0 && (
                                        <>
                                            <h4 className="twm-s-title">Requirements:</h4>
                                            <ul className="description-list-2">
                                                {job.requirements.map((requirement, index) => (
                                                    <li key={index}>
                                                        <i className="feather-check" />
                                                        {requirement}
                                                    </li>
                                                ))}
                                            </ul>
                                        </>
                                    )}

                                    {job.skills && job.skills.length > 0 && (
                                        <>
                                            <h4 className="twm-s-title">Required Skills:</h4>
                                            <div className="twm-job-skills">
                                                {job.skills.map((skill, index) => (
                                                    <span key={index} className="twm-job-skill-tag">
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </>
                                    )}

                                    <div className="twm-two-part-section">
                                        <div className="row">
                                            <div className="col-lg-5 col-md-12">
                                                <h4 className="twm-s-title">Job Information</h4>
                                                <ul className="twm-job-hilites2">
                                                    <li>
                                                        <div className="twm-job-hilite-left">
                                                            <i className="fas fa-calendar-alt" />
                                                            <span className="twm-title">Date Posted</span>
                                                        </div>
                                                        <div className="twm-job-hilite-right">
                                                            <span>{new Date(job.createdAt).toLocaleDateString()}</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="twm-job-hilite-left">
                                                            <i className="fas fa-map-marker-alt" />
                                                            <span className="twm-title">Location</span>
                                                        </div>
                                                        <div className="twm-job-hilite-right">
                                                            <span>{job.location || 'Not specified'}</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="twm-job-hilite-left">
                                                            <i className="fas fa-briefcase" />
                                                            <span className="twm-title">Job Type</span>
                                                        </div>
                                                        <div className="twm-job-hilite-right">
                                                            <span>{job.jobType || 'Full Time'}</span>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="twm-job-hilite-left">
                                                            <i className="fas fa-money-bill-wave" />
                                                            <span className="twm-title">Salary</span>
                                                        </div>
                                                        <div className="twm-job-hilite-right">
                                                            <span>{formatSalary(job.salaryMin, job.salaryMax)}</span>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="col-lg-7 col-md-12">
                                                <SectionJobLocation />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-lg-4 col-md-12 rightSidebar">
                                <SectionJobsSidebar2 config={sidebarConfig} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <SectionOfficePhotos1 />
            <SectionOfficeVideo1 />
            <SectionShareProfile />
            <ApplyJobPopup jobId={jobId} />

            <style jsx>{`
                .twm-job-skills {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                    margin-bottom: 20px;
                }
                .twm-job-skill-tag {
                    background: #f8f9fa;
                    border: 1px solid #dee2e6;
                    border-radius: 20px;
                    padding: 5px 15px;
                    font-size: 12px;
                    color: #495057;
                }
            `}</style>
        </>
    )
}

export default JobDetail1Page;