import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { userService } from "../../../../services/userService";

function AdminEmployersApproved() {
    const navigate = useNavigate();
    const [employers, setEmployers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPendingEmployers();
    }, []);

    const fetchPendingEmployers = async () => {
        const result = await userService.getUsers({ role: 'employer' });
        if (result.success) {
            // Filter employers who have basic info but are not approved
            const pendingEmployers = result.users.filter(user => 
                user.hasBasicInfo && !user.isApproved
            );
            setEmployers(pendingEmployers);
        }
        setLoading(false);
    };

    const handleApprove = async (userId) => {
        const result = await userService.approveUser(userId, true);
        if (result.success) {
            alert('Employer approved successfully!');
            fetchPendingEmployers();
        } else {
            alert('Failed to approve employer: ' + result.message);
        }
    };

    const handleReject = async (userId) => {
        const result = await userService.approveUser(userId, false);
        if (result.success) {
            alert('Employer rejected successfully!');
            fetchPendingEmployers();
        } else {
            alert('Failed to reject employer: ' + result.message);
        }
    };

    if (loading) {
        return <div className="text-center p-5">Loading pending employers...</div>;
    }

	return (
		<>
			<div className="wt-admin-right-page-header clearfix">
				<h2>Pending Employer Approvals</h2>
			</div>

			<div className="panel panel-default site-bg-white">
				<div className="panel-heading wt-panel-heading p-a20">
                    <h4>Employers waiting for approval</h4>
                </div>

				<div className="panel-body wt-panel-body">
					<div className="p-a20 table-responsive">
                        {employers.length === 0 ? (
                            <div className="text-center p-5">
                                <p>No employers pending approval.</p>
                            </div>
                        ) : (
                            <table className="table twm-table table-striped table-borderless">
                                <thead>
                                    <tr>
                                        <th>Company Name</th>
                                        <th>Email</th>
                                        <th>Mobile Number</th>
                                        <th>Submitted Date</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {employers.map((employer) => (
                                        <tr key={employer._id}>
                                            <td>
                                                <a href="javascript:void(0);" className="site-text-primary">
                                                    {employer.meta?.companyName || employer.name}
                                                </a>
                                            </td>
                                            <td>{employer.email}</td>
                                            <td>{employer.mobile || 'Not provided'}</td>
                                            <td>{new Date(employer.updatedAt).toLocaleDateString()}</td>
                                            <td>
                                                <button
                                                    style={{
                                                        backgroundColor: "#28a745",
                                                        color: "#fff",
                                                        border: "none",
                                                        padding: "5px 10px",
                                                        borderRadius: "4px",
                                                        cursor: "pointer",
                                                        marginRight: "5px"
                                                    }}
                                                    onClick={() => handleApprove(employer._id)}>
                                                    Approve
                                                </button>
                                                <button
                                                    style={{
                                                        backgroundColor: "#dc3545",
                                                        color: "#fff",
                                                        border: "none",
                                                        padding: "5px 10px",
                                                        borderRadius: "4px",
                                                        cursor: "pointer",
                                                        marginRight: "5px"
                                                    }}
                                                    onClick={() => handleReject(employer._id)}>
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
                                                    onClick={() => navigate(`/admin/employer-details?id=${employer._id}`)}>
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

export default AdminEmployersApproved;