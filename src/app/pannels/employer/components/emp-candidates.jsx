import { useEffect, useState } from "react";
import JobZImage from "../../../common/jobz-img";
import { loadScript } from "../../../../globals/constants";
import { useNavigate } from "react-router-dom";
import { applicationService } from "../../../../services/applicationService";
import { useAuth } from "../../../../hooks/useAuth";

function EmpCandidatesPage() {
	const navigate = useNavigate();
	const { user } = useAuth();
	const [applications, setApplications] = useState([]);
	const [loading, setLoading] = useState(true);
	const [searchTerm, setSearchTerm] = useState('');
	const [statusFilter, setStatusFilter] = useState('');

	useEffect(() => {
		loadScript("js/custom.js");
		fetchApplications();
	}, []);

	const fetchApplications = async () => {
		if (user?.id) {
			const result = await applicationService.getEmployerApplications(user.id);
			if (result.success) {
				setApplications(result.applications || []);
			} else {
				console.error('Failed to fetch applications:', result.message);
			}
		}
		setLoading(false);
	};

	const filteredApplications = applications.filter(application => {
		const candidateName = application.candidate?.name || '';
		const candidateEmail = application.candidate?.email || '';
		const jobTitle = application.job?.title || '';
		
		const matchesSearch = candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
							 candidateEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
							 jobTitle.toLowerCase().includes(searchTerm.toLowerCase());
		
		const matchesStatus = !statusFilter || application.status === statusFilter;
		
		return matchesSearch && matchesStatus;
	});

	const getStatusBadgeClass = (status) => {
		switch (status) {
			case 'submitted': return 'twm-bg-light-blue';
			case 'review': return 'twm-bg-yellow';
			case 'interview': return 'twm-bg-orange';
			case 'offer': return 'twm-bg-green';
			case 'rejected': return 'twm-bg-red';
			case 'withdrawn': return 'twm-bg-gray';
			default: return 'twm-bg-light-blue';
		}
	};

	const formatDate = (dateString) => {
		return new Date(dateString).toLocaleDateString('en-IN', {
			year: 'numeric',
			month: 'short',
			day: 'numeric'
		});
	};

	if (loading) {
		return <div className="text-center p-5">Loading applications...</div>;
	}

	return (
		<>
			<div className="wt-admin-right-page-header clearfix">
				<h2>Applicants Details</h2>
			</div>

			<div className="panel panel-default site-bg-white p-3">
				<div className="panel-heading wt-panel-heading mb-3">
					<h4 className="panel-tittle">
						<i className="far fa-list-alt" /> Job Applications
					</h4>

					<p className="text-muted">Review and manage candidate applications</p>
				</div>

				<div className="panel-body wt-panel-body">
					<div className="mb-3 d-flex justify-content-between align-items-center">
						<input
							type="text"
							className="form-control w-25"
							placeholder="Search Applicants..."
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
						/>
						<div className="dropdown">
							<button
								className="btn btn-outline-secondary dropdown-toggle"
								type="button"
								data-bs-toggle="dropdown"
							>
								Application Status
							</button>

							<ul className="dropdown-menu">
								<li>
									<a className="dropdown-item" href="#" onClick={() => setStatusFilter('')}>
										All
									</a>
								</li>
								<li>
									<a className="dropdown-item" href="#" onClick={() => setStatusFilter('submitted')}>
										Submitted
									</a>
								</li>
								<li>
									<a className="dropdown-item" href="#" onClick={() => setStatusFilter('review')}>
										Under Review
									</a>
								</li>
								<li>
									<a className="dropdown-item" href="#" onClick={() => setStatusFilter('interview')}>
										Interview
									</a>
								</li>
								<li>
									<a className="dropdown-item" href="#" onClick={() => setStatusFilter('offer')}>
										Offer
									</a>
								</li>
								<li>
									<a className="dropdown-item" href="#" onClick={() => setStatusFilter('rejected')}>
										Rejected
									</a>
								</li>
							</ul>
						</div>
					</div>

					{filteredApplications.length === 0 ? (
						<div className="text-center p-5">
							<p>No applications found. {applications.length === 0 ? 'No candidates have applied yet.' : 'Try adjusting your search criteria.'}</p>
						</div>
					) : (
						<div className="row">
							{filteredApplications.map((application) => (
								<div className="col-lg-6 col-12" key={application._id}>
									<div className="d-flex justify-content-between align-items-center p-3 border rounded mb-3 shadow-sm">
										<div className="d-flex align-items-center gap-3">
											<div
												className="twm-media-pic rounded-circle overflow-hidden"
												style={{ width: "50px", height: "50px" }}
											>
												<JobZImage
													src="images/candidates/pic1.jpg"
													alt={application.candidate?.name || 'Candidate'}
												/>
											</div>

											<div>
												<h5 className="mb-1">{application.candidate?.name || 'Unknown Candidate'}</h5>
												<p className="mb-0 text-muted">{application.candidate?.email || 'No email'}</p>
												<small className="text-muted">
													Applied for {application.job?.title || 'Unknown Position'}
												</small> <br/>

												<small className="text-muted">
													Submitted {formatDate(application.createdAt)}
												</small> <br/>

												<span
													className={`badge ${getStatusBadgeClass(application.status)} text-capitalize`}
												>
													{application.status}
												</span>
											</div>
										</div>

										<div className="d-flex align-items-center gap-3">
											<button
												className="btn btn-outline-primary btn-sm"
												onClick={() => navigate(`/employer/emp-candidate-review?id=${application._id}`)}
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

export default EmpCandidatesPage;