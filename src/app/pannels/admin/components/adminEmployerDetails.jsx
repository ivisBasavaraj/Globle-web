import { useEffect, useState } from "react";
import { loadScript } from "../../../../globals/constants";
import { useNavigate, useSearchParams } from "react-router-dom";
import { userService } from "../../../../services/userService";

function EmployerDetails() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const [employer, setEmployer] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadScript("js/custom.js");
        fetchEmployerDetails();
    }, []);

    const fetchEmployerDetails = async () => {
        const employerId = searchParams.get('id');
        if (employerId) {
            const result = await userService.getUser(employerId);
            if (result.success) {
                setEmployer(result.user);
            }
        }
        setLoading(false);
    };

    if (loading) {
        return <div className="text-center p-5">Loading employer details...</div>;
    }

    if (!employer) {
        return <div className="text-center p-5">Employer not found.</div>;
    }

    const meta = employer.meta || {};

    return (
        <>
            <div className="panel panel-default site-bg-white p-3">
                <div className="panel-heading d-flex justify-content-between align-items-center">
                    <h4 className="panel-tittle">
                        <i className="far fa-user-circle" /> Employer Details
                    </h4>
                </div>

                <div className="panel-body">
                    <button
                        className="btn btn-outline-secondary mb-3"
                        onClick={() => navigate(-1)}
                    >
                        ← Back to List
                    </button>

                    <div className="border rounded p-4 shadow-sm">
                        <div className="row">
                            <div className="col-lg-6 col-12">
                                <div className="mt-2">
                                    <h5 className="mb-1">Company Name</h5>
                                    <p className="mb-0 text-muted">{meta.companyName || 'Not provided'}</p>
                                </div>

                                <div className="mt-2">
                                    <h5 className="mb-1">Email Address</h5>
                                    <p className="mb-0 text-muted">{employer.email}</p>
                                </div>

                                <div className="mt-2">
                                    <h5 className="mb-1">Phone</h5>
                                    <p className="mb-0 text-muted">{employer.mobile || 'Not provided'}</p>
                                </div>

                                <div className="mt-2">
                                    <h5 className="mb-1">Website</h5>
                                    <p className="mb-0 text-muted">{meta.website || 'Not provided'}</p>
                                </div>

                                <div className="mt-2">
                                    <h5 className="mb-1">Est. Since</h5>
                                    <p className="mb-0 text-muted">{meta.establishedYear || 'Not provided'}</p>
                                </div>

                                <div className="mt-2">
                                    <h5 className="mb-1">Team Size</h5>
                                    <p className="mb-0 text-muted">{meta.teamSize || 'Not provided'}</p>
                                </div>

                                <div className="mt-2">
                                    <h5 className="mb-1">Company Type</h5>
                                    <p className="mb-0 text-muted">{meta.companyType || 'Not provided'}</p>
                                </div>

                                <div className="mt-2">
                                    <h5 className="mb-1">Industry Sector</h5>
                                    <p className="mb-0 text-muted">{meta.industrySector || 'Not provided'}</p>
                                </div>
                            </div>

                            <div className="col-lg-6 col-12">
                                <div className="mt-2">
                                    <h5 className="mb-1">Corporate Office Address</h5>
                                    <p className="mb-0 text-muted">{meta.corporateAddress || 'Not provided'}</p>
                                </div>

                                <div className="mt-2">
                                    <h5 className="mb-1">Branch Office Locations</h5>
                                    <p className="mb-0 text-muted">{meta.branchLocations || 'Not provided'}</p>
                                </div>

                                <div className="mt-2">
                                    <h5 className="mb-1">Official Email ID</h5>
                                    <p className="mb-0 text-muted">{meta.officialEmail || 'Not provided'}</p>
                                </div>

                                <div className="mt-2">
                                    <h5 className="mb-1">Official Mobile Number</h5>
                                    <p className="mb-0 text-muted">{meta.officialMobile || 'Not provided'}</p>
                                </div>

                                <div className="mt-2">
                                    <h5 className="mb-1">GST Number</h5>
                                    <p className="mb-0 text-muted">{meta.gst || 'Not provided'}</p>
                                </div>

                                <div className="mt-2">
                                    <h5 className="mb-1">PAN Number</h5>
                                    <p className="mb-0 text-muted">{meta.pan || 'Not provided'}</p>
                                </div>

                                <div className="mt-2">
                                    <h5 className="mb-1">Contact Person Name</h5>
                                    <p className="mb-0 text-muted">{meta.contactPersonName || 'Not provided'}</p>
                                </div>

                                <div className="mt-2">
                                    <h5 className="mb-1">Contact Person Designation</h5>
                                    <p className="mb-0 text-muted">{meta.designation || 'Not provided'}</p>
                                </div>
                            </div>
                        </div>
                       
                        <hr />

                        <div className="row">
                            <div className="col-lg-12">
                               <div className="mt-2">
                                    <h5 className="mb-1">Description</h5>
                                    <p className="mb-0 text-muted">{meta.description || 'Not provided'}</p>
                                </div>
                            </div>
                        </div>

                        <hr />

                        <div className="row">
                            <div className="col-lg-12">
                                <div className="mt-2">
                                    <h5 className="mb-1">Status</h5>
                                    <span className={`badge ${employer.isApproved ? 'twm-bg-green' : 'twm-bg-yellow'}`}>
                                        {employer.isApproved ? 'Approved' : 'Pending Approval'}
                                    </span>
                                </div>
                                <div className="mt-2">
                                    <h5 className="mb-1">Profile Complete</h5>
                                    <span className={`badge ${employer.hasBasicInfo ? 'twm-bg-green' : 'twm-bg-red'}`}>
                                        {employer.hasBasicInfo ? 'Complete' : 'Incomplete'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default EmployerDetails;