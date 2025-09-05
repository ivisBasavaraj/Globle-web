import { useEffect, useState } from "react";
import { loadScript } from "../../../../globals/constants";
import { useNavigate, useSearchParams } from "react-router-dom";
import { jobService } from "../../../../services/jobService";

function EmpJobReviewPage() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadScript("js/custom.js");
        fetchJobDetails();
    }, []);

    const fetchJobDetails = async () => {
        const jobId = searchParams.get('id');
        if (jobId) {
            const result = await jobService.getJob(jobId);
            if (result.success) {
                setJob(result.job);
            }
        }
        setLoading(false);
    };

    if (loading) {
        return <div className="text-center p-5">Loading job details...</div>;
    }

    if (!job) {
        return <div className="text-center p-5">Job not found.</div>;
    }

    const formatSalary = (min, max) => {
        if (min && max) {
            return `₹ ${(min/100000).toFixed(1)}-${(max/100000).toFixed(1)} L.P.A`;
        }
        return 'Not specified';
    };

    return (
        <>
            <div className="panel panel-default site-bg-white p-3">
                <div className="panel-heading d-flex justify-content-between align-items-center">
                    <h4 className="panel-tittle">
                        <i className="far fa-user-circle" /> Job Details
                    </h4>

                    <span className={`badge ${job.isPublished ? 'twm-bg-green' : 'twm-bg-red'} text-capitalize`}>
                        {job.isPublished ? 'Active' : 'Inactive'}
                    </span>
                </div>

                <div className="panel-body">
                    <button
                        className="btn btn-outline-secondary mb-3"
                        onClick={() => navigate(-1)}
                    >
                        ← Back to Jobs List
                    </button>

                    <div className="border rounded p-4 shadow-sm">
                        <div className="row">
                            <div className="col-lg-6 col-12">
                                <div className="mt-2">
                                    <h5 className="mb-1">Job Title</h5>
                                    <p className="mb-0 text-muted">{job.title}</p>
                                </div>

                                <div className="mt-2">
                                    <h5 className="mb-1">Company</h5>
                                    <p className="mb-0 text-muted">{job.company}</p>
                                </div>

                                <div className="mt-2">
                                    <h5 className="mb-1">Location</h5>
                                    <p className="mb-0 text-muted">{job.location || 'Not specified'}</p>
                                </div>

                                <div className="mt-2">
                                    <h5 className="mb-1">Salary Range</h5>
                                    <p className="mb-0 text-muted">{formatSalary(job.salaryMin, job.salaryMax)}</p>
                                </div>

                                <div className="mt-2">
                                    <h5 className="mb-1">Posted Date</h5>
                                    <p className="mb-0 text-muted">{new Date(job.createdAt).toLocaleDateString()}</p>
                                </div>

                                <div className="mt-2">
                                    <h5 className="mb-1">Last Updated</h5>
                                    <p className="mb-0 text-muted">{new Date(job.updatedAt).toLocaleDateString()}</p>
                                </div>
                            </div>

                            <div className="col-lg-6 col-12">
                                <div className="mt-2">
                                    <h5 className="mb-1">Required Skills</h5>
                                    <p className="mb-0 text-muted">
                                        {job.tags && job.tags.length > 0 ? job.tags.join(', ') : 'Not specified'}
                                    </p>
                                </div>

                                <div className="mt-2">
                                    <h5 className="mb-1">Job Status</h5>
                                    <span className={`badge ${job.isPublished ? 'twm-bg-green' : 'twm-bg-red'}`}>
                                        {job.isPublished ? 'Published' : 'Draft'}
                                    </span>
                                </div>
                            </div>
                        </div>
                       
                        <hr />

                        <div className="row">
                            <div className="col-lg-12">
                                <div className="mt-2">
                                    <h5 className="mb-1">Job Description</h5>
                                    <p className="mb-0 text-muted">{job.description}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default EmpJobReviewPage;