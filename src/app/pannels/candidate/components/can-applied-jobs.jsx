import { NavLink } from "react-router-dom";
import { publicUser } from "../../../../globals/route-names";
import JobZImage from "../../../common/jobz-img";
import SectionRecordsFilter from "../../public-user/sections/common/section-records-filter";
import SectionPagination from "../../public-user/sections/common/section-pagination";
import { useEffect, useState } from "react";
import { loadScript } from "../../../../globals/constants";
import { applicationService } from "../../../../services/applicationService";
import authService from "../../../../services/authService";

function CanAppliedJobsPage() {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const _filterConfig = {
        prefix: "Applied",
        type: "jobs",
        total: applications.length.toString(),
        showRange: false,
        showingUpto: ""
    }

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
                setApplications(result.applications || []);
            } else {
                setError(result.message);
            }
        } catch (err) {
            setError('Failed to fetch applications');
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case 'applied': return 'blue';
            case 'shortlisted': return 'green';
            case 'rejected': return 'red';
            case 'interview': return 'orange';
            default: return 'gray';
        }
    };

    return (
        <>
            <div className="twm-right-section-panel candidate-save-job site-bg-gray">
                {/*Filter Short By*/}
                <SectionRecordsFilter _config={_filterConfig} />

                <div className="twm-jobs-list-wrap">
                    {loading ? (
                        <div className="text-center p-4">
                            <div className="spinner-border" role="status">
                                <span className="sr-only">Loading...</span>
                            </div>
                        </div>
                    ) : error ? (
                        <div className="alert alert-danger" role="alert">
                            {error}
                        </div>
                    ) : applications.length === 0 ? (
                        <div className="text-center p-4">
                            <p>No applications found. Start applying to jobs!</p>
                        </div>
                    ) : (
                        <ul>
                            {applications.map((application) => (
                                <li key={application._id}>
                                    <div className="twm-jobs-list-style1 mb-5">
                                        <div className="twm-media">
                                            <JobZImage src="images/jobs-company/pic1.jpg" alt="#" />
                                        </div>
                                        <div className="twm-mid-content">
                                            <NavLink
                                                to={publicUser.jobs.DETAIL1}
                                                className="twm-job-title"
                                            >
                                                <h4>
                                                    {application.job?.title || 'Job Title'}
                                                    <span className="twm-job-post-duration">
                                                        / {new Date(application.createdAt).toLocaleDateString()}
                                                    </span>
                                                </h4>
                                            </NavLink>
                                            <p className="twm-candidate-address">
                                                <i className="feather-map-pin" /> {application.job?.location || 'Location'}
                                            </p>
                                            <span className="twm-job-websites site-text-primary">
                                                {application.job?.company || 'Company'}
                                            </span>
                                        </div>
                                        
                                        <div className="twm-right-content">
                                            <div className="twm-jobs-category">
                                                <span className={`twm-bg-${getStatusColor(application.status)}`}>
                                                    {application.status || 'Applied'}
                                                </span>
                                            </div>

                                            <div className="twm-jobs-amount">
                                                {application.job?.salaryMin && application.job?.salaryMax 
                                                    ? `₹${application.job.salaryMin} - ₹${application.job.salaryMax}` 
                                                    : 'Salary not specified'}
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <SectionPagination />
            </div>
        </>
    );
}

export default CanAppliedJobsPage;