import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../../services/api";

function AdminEmployersRejected() {
	const navigate = useNavigate();
	const [users, setUsers] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		fetchRejectedUsers();
	}, []);

	const fetchRejectedUsers = async () => {
		try {
			const response = await api.get('/api/users?role=employer');
			if (response.data.success) {
				const rejectedUsers = response.data.data.filter(user => user.isApproved === false);
				setUsers(rejectedUsers);
			}
		} catch (error) {
			console.error('Error fetching users:', error);
		} finally {
			setLoading(false);
		}
	};

	if (loading) {
		return <div className="text-center p-5">Loading...</div>;
	}

	return (
		<>
			<div className="wt-admin-right-page-header clearfix">
				<h2>Rejected Employers</h2>
			</div>

			<div className="panel panel-default site-bg-white">
				<div className="panel-heading wt-panel-heading p-a20"></div>

				<div className="panel-body wt-panel-body">
					<div className="p-a20 table-responsive">
						{users.length === 0 ? (
							<div className="text-center p-5">
								<i className="fa fa-users fa-3x text-muted mb-3"></i>
								<h4 className="text-muted">No Rejected Employers</h4>
								<p className="text-muted">No rejected employer accounts found.</p>
							</div>
						) : (
							<table className="table twm-table table-striped table-borderless">
								<thead>
									<tr>
										<th>Name</th>
										<th>Email</th>
										<th>Mobile Number</th>
										<th>Actions</th>
									</tr>
								</thead>

								<tbody>
									{users.map((user) => (
										<tr key={user._id}>
											<td>
												<span className="site-text-primary">
													{user.name}
												</span>
											</td>
											<td>{user.email}</td>
											<td>{user.mobile || 'N/A'}</td>
											<td>
												<button
													style={{
														backgroundColor: "#5781FF",
														color: "#fff",
														border: "none",
														padding: "5px 10px",
														borderRadius: "4px",
														cursor: "pointer",
													}}
													onClick={() => navigate(`/admin/employer-details/${user._id}`)}>
													View Details
												</button>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						)}
					</div>
				</div>
			</div>
		</>
	);
}

export default AdminEmployersRejected;