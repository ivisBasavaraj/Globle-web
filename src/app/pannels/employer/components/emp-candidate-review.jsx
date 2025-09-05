import { useEffect, useState } from "react";
import JobZImage from "../../../common/jobz-img";
import { loadScript } from "../../../../globals/constants";
import { useNavigate, useSearchParams } from "react-router-dom";
import { applicationService } from "../../../../services/applicationService";
import { userService } from "../../../../services/userService";

function EmpCandidateReviewPage() {
	const navigate = useNavigate();
	const [searchParams] = useSearchParams();
	const applicationId = searchParams.get('id');
	
	const [application, setApplication] = useState(null);
	const [candidate, setCandidate] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		loadScript("js/custom.js");
		if (applicationId) {
			fetchApplicationData();
		}
	}, [applicationId]);

	const fetchApplicationData = async () => {
		try {
			setLoading(true);
			const result = await applicationService.getApplication(applicationId);
			if (result.success) {
				setApplication(result.application);
				if (result.application.candidate) {
					const candidateResult = await userService.getUser(result.application.candidate._id || result.application.candidate);
					if (candidateResult.success) {
						setCandidate(candidateResult.user);
					}
				}
			} else {
				setError(result.message);
			}
		} catch (err) {
			setError('Failed to fetch application data');
		} finally {
			setLoading(false);
		}
	};

	const getStatusColor = (status) => {
		switch (status?.toLowerCase()) {
			case 'submitted': return 'bg-primary';
			case 'review': return 'bg-warning';
			case 'interview': return 'bg-info';
			case 'offer': return 'bg-success';
			case 'rejected': return 'bg-danger';
			default: return 'bg-secondary';
		}
	};

	const handleDownloadResume = async (resumeUrl, fileName) => {
		if (!resumeUrl) {
			alert('Resume not available');
			return;
		}
		
		try {
			const response = await fetch(`/api/files/download/${resumeUrl}`);
			if (response.ok) {
				const blob = await response.blob();
				const url = window.URL.createObjectURL(blob);
				const link = document.createElement('a');
				link.href = url;
				link.download = fileName || 'resume';
				link.click();
				window.URL.revokeObjectURL(url);
			} else {
				alert('Resume file not found');
			}
		} catch (error) {
			console.error('Download error:', error);
			alert('Error downloading resume');
		}
	};

	const handleStatusUpdate = async (newStatus) => {
		try {
			setLoading(true);
			
			// Update application status
			const result = await applicationService.updateApplication(applicationId, { status: newStatus });
			if (result.success) {
				setApplication(prev => ({ ...prev, status: newStatus }));
				
				// Update user approval status if accepting
				if (newStatus === 'offer' && candidate) {
					const approvalResult = await userService.updateUser(candidate._id, { isApproved: true });
					if (approvalResult.success) {
						setCandidate(prev => ({ ...prev, isApproved: true }));
					}
				}
				
				alert(`Application ${newStatus === 'offer' ? 'accepted and candidate approved' : newStatus === 'rejected' ? 'rejected' : 'updated to interview'} successfully!`);
			} else {
				alert(result.message || 'Failed to update application status');
			}
		} catch (err) {
			alert('Error updating application status');
		} finally {
			setLoading(false);
		}
	};

	if (loading) {
		return (
			<div className="text-center p-5">
				<div className="spinner-border" role="status">
					<span className="sr-only">Loading...</span>
				</div>
			</div>
		);
	}

	if (error || !application) {
		return (
			<div className="alert alert-danger" role="alert">
				{error || 'Application not found'}
			</div>
		);
	}

	return (
		<>
			<div className="panel panel-default site-bg-white p-3">
				<div className="panel-heading d-flex justify-content-between align-items-center">
					<h4 className="panel-tittle">
						<i className="far fa-user-circle" /> Applicant Details
					</h4>
					<span className={`badge ${getStatusColor(application.status)} text-white text-capitalize`}>
						{application.status || 'Submitted'}
					</span>
				</div>

				<div className="panel-body">
					<button
						className="btn btn-outline-secondary mb-3"
						onClick={() => navigate(-1)}
					>
						← Back to Applicants List
					</button>

					<div className="border rounded p-4 shadow-sm">
						<div className="row">
							<div className="col-lg-6 col-12">
								<div className="twm-media-pic rounded-circle overflow-hidden mb-3"
									style={{ width: "80px", height: "80px" }}>
									<JobZImage src="images/candidates/pic1.jpg" alt="" />
								</div>

								<div className="mt-2">
									<h5 className="mb-1">Full Name</h5>
									<p className="mb-0 text-muted">{candidate?.name || application.candidate?.name || 'N/A'}</p>
								</div>

								<div className="mt-2">
									<h5 className="mb-1">Email</h5>
									<p className="mb-0 text-muted">{candidate?.email || application.candidate?.email || 'N/A'}</p>
								</div>

								<div className="mt-2">
									<h5 className="mb-1">Mobile No.</h5>
									<p className="mb-0 text-muted">{candidate?.phone || 'N/A'}</p>
								</div>

								<div className="mt-2">
									<h5 className="mb-1">Applied For</h5>
									<p className="mb-0 text-muted">{application.job?.title || 'N/A'}</p>
								</div>

								<div className="mt-2">
									<h5 className="mb-1">Company</h5>
									<p className="mb-0 text-muted">{application.job?.company || 'N/A'}</p>
								</div>
							</div>

							<div className="col-lg-6 col-12">
								<div className="mt-2">
									<h5 className="mb-1">Application Date</h5>
									<p className="mb-0 text-muted">{new Date(application.createdAt).toLocaleDateString()}</p>
								</div>

								<div className="mt-2">
									<h5 className="mb-1">Job Location</h5>
									<p className="mb-0 text-muted">{application.job?.location || 'N/A'}</p>
								</div>

								<div className="mt-2">
									<h5 className="mb-1">Salary Range</h5>
									<p className="mb-0 text-muted">
										{application.job?.salaryMin && application.job?.salaryMax 
											? `₹${application.job.salaryMin} - ₹${application.job.salaryMax}` 
											: 'Not specified'}
									</p>
								</div>

								<div className="mt-2">
									<h5 className="mb-1">User Role</h5>
									<p className="mb-0 text-muted">{candidate?.role || 'Candidate'}</p>
								</div>

								<div className="mt-2">
									<h5 className="mb-1">Account Status</h5>
									<p className="mb-0 text-muted">
										<span className={`badge ${candidate?.isApproved ? 'bg-success' : 'bg-warning'} text-white`}>
											{candidate?.isApproved ? 'Approved' : 'Pending Approval'}
										</span>
									</p>
								</div>

								<div className="mt-2">
									<h5 className="mb-1">Basic Info Status</h5>
									<p className="mb-0 text-muted">
										<span className={`badge ${candidate?.hasBasicInfo ? 'bg-info' : 'bg-secondary'} text-white`}>
											{candidate?.hasBasicInfo ? 'Completed' : 'Incomplete'}
										</span>
									</p>
								</div>

								{candidate?.resumeFileName && (
									<div className="mt-2">
										<h5 className="mb-1">Resume</h5>
										<p className="mb-0 text-muted">
											<i className="fa fa-file-pdf text-danger"></i> {candidate.resumeFileName}
											<br />
											<button 
												className="btn btn-sm btn-outline-primary mt-1"
												onClick={() => handleDownloadResume(candidate.resumeUrl, candidate.resumeFileName)}
											>
												<i className="fa fa-download"></i> Download Resume
											</button>
										</p>
									</div>
								)}
							</div>
						</div>

						{application.coverLetter && (
							<>
								<hr />
								<div className="mt-3">
									<h5 className="mb-2">Cover Letter</h5>
									<p className="text-muted">{application.coverLetter}</p>
								</div>
							</>
						)}

						{application.notes && (
							<>
								<hr />
								<div className="mt-3">
									<h5 className="mb-2">Notes</h5>
									<p className="text-muted">{application.notes}</p>
								</div>
							</>
						)}

						<hr />
						<div className="mt-3">
							<h5 className="mb-2">Candidate Profile</h5>
							<div className="row">
								{candidate?.resumeHeadline && (
									<div className="col-md-12 mb-2">
										<strong>Resume Headline:</strong>
										<p className="text-muted">{candidate.resumeHeadline}</p>
									</div>
								)}
								{candidate?.profileSummary && (
									<div className="col-md-12 mb-2">
										<strong>Profile Summary:</strong>
										<p className="text-muted">{candidate.profileSummary}</p>
									</div>
								)}
								{candidate?.dateOfBirth && (
									<div className="col-md-6 mb-2">
										<strong>Date of Birth:</strong>
										<p className="text-muted">{new Date(candidate.dateOfBirth).toLocaleDateString()}</p>
									</div>
								)}
								{candidate?.gender && (
									<div className="col-md-6 mb-2">
										<strong>Gender:</strong>
										<p className="text-muted text-capitalize">{candidate.gender}</p>
									</div>
								)}
								{candidate?.fatherHusbandName && (
									<div className="col-md-6 mb-2">
										<strong>Father's/Husband's Name:</strong>
										<p className="text-muted">{candidate.fatherHusbandName}</p>
									</div>
								)}
								{candidate?.motherName && (
									<div className="col-md-6 mb-2">
										<strong>Mother's Name:</strong>
										<p className="text-muted">{candidate.motherName}</p>
									</div>
								)}
								{candidate?.residentialAddress && (
									<div className="col-md-12 mb-2">
										<strong>Residential Address:</strong>
										<p className="text-muted">{candidate.residentialAddress}</p>
									</div>
								)}
							</div>
						</div>

						<hr />
						<div className="mt-3">
							<h5 className="mb-2">Actions</h5>
							<div className="btn-group" role="group">
								<button 
									className="btn btn-success btn-sm"
									onClick={() => handleStatusUpdate('offer')}
									disabled={loading}
								>
									Accept
								</button>
								<button 
									className="btn btn-warning btn-sm"
									onClick={() => handleStatusUpdate('interview')}
									disabled={loading}
								>
									Schedule Interview
								</button>
								<button 
									className="btn btn-danger btn-sm"
									onClick={() => handleStatusUpdate('rejected')}
									disabled={loading}
								>
									Reject
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}

export default EmpCandidateReviewPage;