import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../../services/api";

function AdminEmployersAllRequest() {
	const navigate = useNavigate();
	const [users, setUsers] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		fetchUsers();
	}, []);

	const fetchUsers = async () => {
		try {
			const response = await api.get('/api/users?role=employer');
			if (response.data.success) {
				setUsers(response.data.data);
			}
		} catch (error) {
			console.error('Error fetching users:', error);
		} finally {
			setLoading(false);
		}
	};

	const handleApprove = async (userId) => {
		try {
			await api.post(`/api/users/${userId}/approve`, { approved: true });
			fetchUsers(); // Refresh list
			alert('Employer approved successfully!');
		} catch (error) {
			console.error('Error approving user:', error);
			alert('Failed to approve employer');
		}
	};

	const handleReject = async (userId) => {
		try {
			await api.post(`/api/users/${userId}/approve`, { approved: false });
			fetchUsers(); // Refresh list
			alert('Employer rejected successfully!');
		} catch (error) {
			console.error('Error rejecting user:', error);
			alert('Failed to reject employer');
		}
	};

	if (loading) {
		return <div className="text-center p-5">Loading...</div>;
	}

	return (
		<>
			<div className="wt-admin-right-page-header clearfix">
				<h2>Employers Details</h2>
			</div>

			<div className="panel panel-default site-bg-white">
				<div className="panel-heading wt-panel-heading p-a20"></div>

				<div className="panel-body wt-panel-body">
					<div className="p-a20 table-responsive">
						{users.length === 0 ? (
							<div className="text-center p-5">
								<i className="fa fa-users fa-3x text-muted mb-3"></i>
								<h4 className="text-muted">No Employer Requests</h4>
								<p className="text-muted">No employer registration requests found.</p>
							</div>
						) : (
							<table className="table twm-table table-striped table-borderless">
								<thead>
									<tr>
										<th>Name</th>
										<th>Email</th>
										<th>Mobile Number</th>
										<th>Status</th>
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
												<span className={`badge ${user.isApproved ? 'bg-success' : 'bg-warning'}`}>
													{user.isApproved ? 'Approved' : 'Pending'}
												</span>
											</td>
											<td>
												{!user.isApproved && (
													<button
														onClick={() => handleApprove(user._id)}
														style={{
															backgroundColor: "green",
															color: "#fff",
															border: "none",
															padding: "5px 10px",
															borderRadius: "4px",
															cursor: "pointer",
														}}
													>
														Approve
													</button>
												)}

												<button
													onClick={() => handleReject(user._id)}
													style={{
														backgroundColor: "#dc3545",
														color: "#fff",
														border: "none",
														padding: "5px 10px",
														borderRadius: "4px",
														cursor: "pointer",
													}}
													className="ms-3"
												>
													Reject
												</button>

												<button
													style={{
														backgroundColor: "#5781FF",
														color: "#fff",
														border: "none",
														padding: "5px 10px",
														borderRadius: "4px",
														cursor: "pointer",
													}}
													className="ms-3"
													onClick={() => navigate(`/admin/employer-details?id=${user._id}`)}>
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

export default AdminEmployersAllRequest;