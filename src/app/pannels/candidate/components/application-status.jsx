import { useState, useEffect } from "react";
import { loadScript } from "../../../../globals/constants";
import authService from "../../../../services/authService";
import { applicationService } from "../../../../services/applicationService";

function CanStatusPage() {
	const [applications, setApplications] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		loadScript("js/custom.js");
		fetchApplications();
	}, []);

	const fetchApplications = async () => {
		try {
			setLoading(true);
			const user = authService.getStoredUser();
			if (!user) {
				setError('User not authenticated');
				return;
			}

			const result = await applicationService.getApplications({ candidate: user._id });
			if (result.success) {
				setApplications(result.applications || result.data || []);
			} else {
				setError(result.message);
			}
		} catch (err) {
			console.error('Error fetching applications:', err);
			setError('Failed to fetch applications');
		} finally {
			setLoading(false);
		}
	};

	const getStatusColor = (status) => {
		switch (status?.toLowerCase()) {
			case 'submitted': return 'blue';
			case 'review': return 'orange';
			case 'interview': return 'purple';
			case 'offer': return 'green';
			case 'rejected': return 'red';
			case 'withdrawn': return 'gray';
			default: return 'gray';
		}
	};

	return (
		<>
			<div className="wt-admin-right-page-header clearfix">
				<h2>Application Status</h2>
			</div>
			
			<div className="twm-pro-view-chart-wrap">
				<div className="col-lg-12 col-md-12 mb-4">
					<div className="panel panel-default site-bg-white">
						<div className="panel-body wt-panel-body">
							<div className="twm-D_table p-a20 table-responsive">
								{loading ? (
									<div className="text-center p-5">
										<div className="spinner-border" role="status">
											<span className="sr-only">Loading...</span>
										</div>
									</div>
								) : error ? (
									<div className="alert alert-danger" role="alert">
										{error}
									</div>
								) : applications.length === 0 ? (
									<div className="text-center p-5">
										<i className="fa fa-briefcase fa-3x text-muted mb-3"></i>
										<h4 className="text-muted">No Applications Yet</h4>
										<p className="text-muted">You haven't applied to any jobs yet. Start applying to see your application status here.</p>
									</div>
								) : (
									<table className="table table-bordered">
										<thead>
											<tr>
												<th>Date Applied</th>
												<th>Company</th>
												<th>Position</th>
												<th>Status</th>
												<th>Location</th>
												<th>Salary</th>
											</tr>
										</thead>
										<tbody>
											{applications.map((app) => (
												<tr key={app._id}>
													<td>{new Date(app.createdAt).toLocaleDateString()}</td>
													<td>
														<div className="twm-DT-candidates-list">
															<div className="twm-mid-content">
																<div className="twm-job-title">
																	<h4>{app.job?.company || 'Company'}</h4>
																</div>
															</div>
														</div>
													</td>
													<td>{app.job?.title || 'Position'}</td>
													<td>
														<div className="twm-jobs-category">
															<span className={`twm-bg-${getStatusColor(app.status)}`}>
																{app.status || 'Submitted'}
															</span>
														</div>
													</td>
													<td>
														<i className="feather-map-pin" /> {app.job?.location || 'Location'}
													</td>
													<td>
														{app.job?.salaryMin && app.job?.salaryMax 
															? `₹${app.job.salaryMin} - ₹${app.job.salaryMax}` 
															: 'Not specified'}
													</td>
												</tr>
											))}
										</tbody>
									</table>
								)}
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}

export default CanStatusPage;