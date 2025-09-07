import { useState, useEffect } from "react";
import JobZImage from "../../../common/jobz-img";
import { loadScript } from "../../../../globals/constants";
import adminService from "../../../../services/adminService";

function AdminCandidates() {
    const [candidates, setCandidates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [pagination, setPagination] = useState({});

    useEffect(() => {
        loadScript("js/custom.js");
        fetchCandidates();
    }, []);

    const fetchCandidates = async (filters = {}) => {
        try {
            setLoading(true);
            const result = await adminService.getCandidates(filters);
            
            if (result.success) {
                setCandidates(result.candidates || []);
                setPagination(result.pagination || {});
                setError('');
            } else {
                setError(result.message || 'Failed to fetch candidates');
                setCandidates([]);
            }
        } catch (err) {
            setError('Network error occurred while fetching candidates');
            console.error('Candidates fetch error:', err);
            setCandidates([]);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString();
    };

    const getStatusBadge = (status) => {
        const statusClasses = {
            'active': 'twm-bg-green',
            'inactive': 'twm-bg-sky',
            'pending': 'twm-bg-golden',
            'approved': 'twm-bg-green',
            'rejected': 'twm-bg-sky'
        };
        
        return (
            <span className={statusClasses[status] || 'twm-bg-golden'}>
                {status || 'Unknown'}
            </span>
        );
    };

    const handleDeleteCandidate = async (candidateId, candidateName) => {
        if (window.confirm(`Are you sure you want to delete ${candidateName}?`)) {
            try {
                const result = await adminService.deleteUser(candidateId);
                if (result.success) {
                    // Refresh the candidates list
                    fetchCandidates();
                    alert('Candidate deleted successfully');
                } else {
                    alert(result.message || 'Failed to delete candidate');
                }
            } catch (err) {
                alert('Error deleting candidate');
                console.error('Delete error:', err);
            }
        }
    };

    return (
        <>
            <div className="wt-admin-right-page-header clearfix">
                <h2>Candidates</h2>
                <div className="breadcrumbs"><a href="#">Home</a><a href="#">Dashboard</a><span>Candidates</span></div>
                {error && (
                    <div className="alert alert-warning mt-2" role="alert">
                        <small>{error}</small>
                    </div>
                )}
            </div>
            <div className="twm-pro-view-chart-wrap">
                <div className="col-lg-12 col-md-12 mb-4">
                    <div className="panel panel-default site-bg-white m-t30">
                        <div className="panel-heading wt-panel-heading p-a20">
                            <h4 className="panel-tittle m-a0"><i className="far fa-list-alt" />All Candidates</h4>
                        </div>
                        <div className="panel-body wt-panel-body">
                            <div className="twm-D_table p-a20 table-responsive">
                                <table id="candidate_data_table" className="table table-bordered">
                                    <thead>
                                        <tr>
                                            <th><input type="checkbox" id="candidate_select_all" /></th>
                                            <th>Name</th>
                                            <th>Job Title</th>
                                            <th>Registration Date</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {loading ? (
                                            <tr>
                                                <td colSpan="6" className="text-center">
                                                    <div className="spinner-border" role="status">
                                                        <span className="sr-only">Loading...</span>
                                                    </div>
                                                    <p className="mt-2">Loading candidates...</p>
                                                </td>
                                            </tr>
                                        ) : candidates.length === 0 ? (
                                            <tr>
                                                <td colSpan="6" className="text-center">
                                                    <p className="text-muted">No candidates found.</p>
                                                </td>
                                            </tr>
                                        ) : (
                                            candidates.map((candidate, index) => (
                                                <tr key={candidate._id || index}>
                                                    <td><input type="checkbox" /></td>
                                                    <td>
                                                        <div className="twm-DT-candidates-list">
                                                            <div className="twm-media">
                                                                <div className="twm-media-pic">
                                                                    <JobZImage 
                                                                        src={candidate.profilePicture || "images/candidates/pic1.jpg"} 
                                                                        alt={candidate.name || "Candidate"} 
                                                                    />
                                                                </div>
                                                            </div>
                                                            <div className="twm-mid-content">
                                                                <a href="#" className="twm-job-title">
                                                                    <h4>{candidate.name || 'N/A'}</h4>
                                                                    <p className="twm-candidate-address">
                                                                        <i className="feather-map-pin" />
                                                                        {candidate.location || candidate.city || 'Location not specified'}
                                                                    </p>
                                                                </a>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>{candidate.jobTitle || candidate.profession || 'Not specified'}</td>
                                                    <td>{formatDate(candidate.createdAt || candidate.registrationDate)}</td>
                                                    <td>
                                                        <div className="twm-jobs-category">
                                                            {getStatusBadge(candidate.status)}
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <div className="twm-table-controls">
                                                            <ul className="twm-DT-controls-icon list-unstyled">
                                                                <li>
                                                                    <button 
                                                                        title="View profile" 
                                                                        data-bs-toggle="tooltip" 
                                                                        data-bs-placement="top"
                                                                        onClick={() => window.open(`/candidate-profile/${candidate._id}`, '_blank')}
                                                                    >
                                                                        <span className="fa fa-eye" />
                                                                    </button>
                                                                </li>
                                                                <li>
                                                                    <button 
                                                                        title="Send message" 
                                                                        data-bs-toggle="tooltip" 
                                                                        data-bs-placement="top"
                                                                        onClick={() => console.log('Send message to:', candidate.name)}
                                                                    >
                                                                        <span className="far fa-envelope-open" />
                                                                    </button>
                                                                </li>
                                                                <li>
                                                                    <button 
                                                                        title="Delete" 
                                                                        data-bs-toggle="tooltip" 
                                                                        data-bs-placement="top"
                                                                        onClick={() => handleDeleteCandidate(candidate._id, candidate.name)}
                                                                    >
                                                                        <span className="far fa-trash-alt" />
                                                                    </button>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default AdminCandidates;