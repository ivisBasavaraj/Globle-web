import CountUp from "react-countup";
import { useState, useEffect } from "react";
import authService from "../../../../../services/authService";
import { applicationService } from "../../../../../services/applicationService";

function SectionCandidateOverview() {
	const [user, setUser] = useState(null);
	const [stats, setStats] = useState({
		applied: 0,
		inProgress: 0,
		shortlisted: 0
	});
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const userData = authService.getStoredUser();
		setUser(userData);
		if (userData) {
			fetchStats(userData._id);
		}
	}, []);

	const fetchStats = async (userId) => {
		try {
			const result = await applicationService.getApplications({ candidate: userId });
			if (result.success) {
				const applications = result.applications || [];
				const applied = applications.length;
				const inProgress = applications.filter(app => 
					app.status === 'interview' || app.status === 'review'
				).length;
				const shortlisted = applications.filter(app => 
					app.status === 'offer'
				).length;
				
				setStats({ applied, inProgress, shortlisted });
			}
		} catch (error) {
			console.error('Failed to fetch stats:', error);
		} finally {
			setLoading(false);
		}
	};

	return (
		<>
			<div className="wt-admin-right-page-header">
				<h2>{user?.name || 'Loading...'}</h2>
				<p>{user?.email || ''}</p>
			</div>

			<div className="twm-dash-b-blocks mb-5">
				<div className="row">
					{/* Reusable card component */}
					{[
						{
							bg: "#e0f7fa",
							icon: "flaticon-resume",
							color: "text-info",
							count: stats.applied,
							label: "Applied",
						},
						{
							bg: "#fff3e0",
							icon: "flaticon-envelope",
							color: "text-warning",
							count: stats.inProgress,
							label: "In Progress",
						},
						{
							bg: "#e8f5e8",
							icon: "flaticon-star",
							color: "text-success",
							count: stats.shortlisted,
							label: "Shortlisted",
						},
					].map((card, index) => (
						<div className="col-xl-4 col-lg-4 col-md-12 mb-3" key={index}>
							<div className="panel panel-default">
								<div
									className="panel-body wt-panel-body dashboard-card-2"
									style={{ backgroundColor: card.bg }}
								>
									<div
										className="d-flex align-items-center"
										style={{ display: "flex", justifyContent: "flex-end" }}
									>
										<div
											className={`wt-card-icon-2 me-3 fs-2 ${card.color}`}
											style={{ lineHeight: "1" }}
										>
											<i className={card.icon} />
										</div>

										<div>
											<div className={`counter fw-bold fs-4 ${card.color}`}>
												{loading ? '...' : <CountUp end={card.count} duration={2} />}
											</div>
											<h5 className="mb-0 mt-1">{card.label}</h5>
										</div>
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</>
	);
}

export default SectionCandidateOverview;