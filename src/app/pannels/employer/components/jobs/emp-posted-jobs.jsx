import { useEffect, useState } from "react";
import { loadScript } from "../../../../../globals/constants";
import { NavLink, useNavigate } from "react-router-dom";
import { employer, empRoute } from "../../../../../globals/route-names";
import { jobService } from "../../../../../services/jobService";
import { useAuth } from "../../../../../hooks/useAuth";

export default function EmpPostedJobs() {
	const navigate = useNavigate();
    const { user } = useAuth();
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [canPost, setCanPost] = useState(false);
    const [approvalMessage, setApprovalMessage] = useState('');
    
    useEffect(() => {
        loadScript("js/custom.js");
        checkApprovalStatus();
        fetchJobs();
    }, [user]);

    const checkApprovalStatus = async () => {
        if (user?.id) {
            const result = await jobService.canPostJobs();
            setCanPost(result.canPost);
            setApprovalMessage(result.message);
        }
    };

    const fetchJobs = async () => {
        if (user?.id) {
            const result = await jobService.getEmployerJobs(user.id);
            if (result.success) {
                setJobs(result.jobs || []);
            } else {
                console.error('Failed to fetch jobs:', result.message);
            }
        }
        setLoading(false);
    };

    const filteredJobs = jobs.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             job.company.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = !statusFilter || 
                             (statusFilter === 'active' && job.isPublished) ||
                             (statusFilter === 'inactive' && !job.isPublished);
        return matchesSearch && matchesStatus;
    });

    const formatSalary = (min, max) => {
        if (min && max) {
            return `₹ ${(min/100000).toFixed(1)}-${(max/100000).toFixed(1)} L.P.A`;
        }
        return 'Salary not specified';
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    if (loading) {
        return <div className="text-center p-5">Loading jobs...</div>;
    }

	return (
		<>
			<div className="wt-admin-right-page-header clearfix">
				<h2>Jobs Posted</h2>
			</div>

			<div className="panel panel-default site-bg-white p-3">
				<div className="panel-heading wt-panel-heading mb-3 d-flex justify-content-between">
                    <div>
                        <h4 className="panel-tittle">
                            <i className="far fa-list-alt" /> Job Details
                        </h4>

                        <p className="text-muted">Review and manage jobs details</p>
                    </div>
				
                    <div className="text-left">
                        {canPost ? (
                            <NavLink to={empRoute(employer.POST_A_JOB)}>
                                <button type="submit" className="site-button">
                                    Post Job
                                </button>
                            </NavLink>
                        ) : (
                            <div>
                                <button type="button" className="site-button" disabled>
                                    Post Job
                                </button>
                                <p className="text-muted mt-2 small">{approvalMessage}</p>
                                <button 
                                    type="button" 
                                    className="btn btn-sm btn-outline-secondary mt-2"
                                    onClick={checkApprovalStatus}
                                >
                                    Refresh Status
                                </button>
                            </div>
                        )}
                    </div>
				</div>

				<div className="panel-body wt-panel-body">
					<div className="mb-3 d-flex justify-content-between align-items-center">
						<input
							type="text"
							className="form-control w-25"
							placeholder="Search jobs..."
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
						/>
						<div className="dropdown">
							<button
								className="btn btn-outline-secondary dropdown-toggle"
								type="button"
								data-bs-toggle="dropdown"
							>
								Job Post Status
							</button>

							<ul className="dropdown-menu">
								<li>
									<a className="dropdown-item" href="#" onClick={() => setStatusFilter('')}>
										All
									</a>
								</li>
								<li>
									<a className="dropdown-item" href="#" onClick={() => setStatusFilter('active')}>
										Active
									</a>
								</li>

								<li>
									<a className="dropdown-item" href="#" onClick={() => setStatusFilter('inactive')}>
										Inactive
									</a>
								</li>
							</ul>
						</div>
					</div>

					{!canPost && (
						<div className="alert alert-warning">
							<strong>Account Pending:</strong> {approvalMessage}
						</div>
					)}

					{filteredJobs.length === 0 ? (
						<div className="text-center p-5">
							<p>No jobs found. {jobs.length === 0 && canPost ? 'Start by posting your first job!' : jobs.length === 0 ? 'Complete your profile and wait for admin approval to post jobs.' : 'Try adjusting your search criteria.'}</p>
						</div>
					) : (
						<div className="row">
							{filteredJobs.map((job) => (
							<div className="col-lg-6 col-12" key={job._id}>
								<div className="d-flex justify-content-between align-items-center p-3 border rounded mb-3 shadow-sm">
									<div className="d-flex align-items-center gap-3">
										<div>
											<h5 className="mb-1">{job.title}</h5>
											<p className="mb-0 text-muted">{job.location || 'Location not specified'}</p>

											<small className="text-muted">
												{formatSalary(job.salaryMin, job.salaryMax)}
											</small><br/>

											<small className="text-muted">
												Posted {formatDate(job.createdAt)}
											</small>
										</div>
									</div>

									<div className="d-flex align-items-center gap-3">
										<span
											className={`badge ${job.isPublished ? 'twm-bg-green' : 'twm-bg-red'} text-capitalize`}
										>
											{job.isPublished ? 'Active' : 'Inactive'}
										</span>

										<button
											className="btn btn-outline-primary btn-sm"
											onClick={() => navigate(`/employer/emp-job-review?id=${job._id}`)}
										>
											<i className="fa fa-eye me-1" /> View Details
										</button>
									</div>
								</div>
							</div>
							))}
						</div>
					)}
				</div>
			</div>
		</>
	);
}