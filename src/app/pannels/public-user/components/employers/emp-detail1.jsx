import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import JobZImage from "../../../../common/jobz-img";
import SectionEmployersCandidateSidebar from "../../sections/common/section-emp-can-sidebar";
import SectionShareProfile from "../../sections/common/section-share-profile";
import SectionOfficePhotos1 from "../../sections/common/section-office-photos1";
import SectionOfficeVideo1 from "../../sections/common/section-office-video1";
import SectionAvailableJobsList from "../../sections/employers/detail/section-available-jobs-list";
import { loadScript } from "../../../../../globals/constants";
import { adminService } from "../../../../../services/adminService";

function EmployersDetail1Page() {
    const { employerId } = useParams();
    const [employer, setEmployer] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        loadScript("js/custom.js");
        if (employerId) {
            fetchEmployerDetails();
        }
    }, [employerId]);

    const fetchEmployerDetails = async () => {
        try {
            setLoading(true);
            const result = await adminService.getEmployers({ _id: employerId });
            
            if (result.success && result.employers && result.employers.length > 0) {
                setEmployer(result.employers[0]);
                setError('');
            } else {
                setError('Employer not found');
            }
        } catch (err) {
            setError('Network error occurred while fetching employer details');
            console.error('Employer detail fetch error:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="section-full p-t120 p-b90 bg-white">
                <div className="container">
                    <div className="text-center py-5">
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading employer details...</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (error || !employer) {
        return (
            <div className="section-full p-t120 p-b90 bg-white">
                <div className="container">
                    <div className="alert alert-danger" role="alert">
                        <i className="fas fa-exclamation-triangle me-2"></i>
                        {error || 'Employer not found'}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="section-full p-t120 p-b90 bg-white">
                <div className="container">
                    <div className="section-content">
                        <div className="row d-flex justify-content-center">
                            <div className="col-lg-8 col-md-12">
                                {/* Employer detail START */}
                                <div className="cabdidate-de-info">
                                    <div className="twm-employer-self-wrap">
                                        <div className="twm-employer-self-info">
                                            <div className="twm-employer-self-top">
                                                <div className="twm-media-bg">
                                                    <JobZImage src="images/employer-bg.jpg" alt="#" />
                                                </div>
                                                <div className="twm-mid-content">
                                                    <div className="twm-media">
                                                        <div className="company-logo-placeholder">
                                                            <span className="company-initial">
                                                                {employer.name ? employer.name.charAt(0).toUpperCase() : 'C'}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <h4 className="twm-job-title">
                                                        {employer.name || 'Company Name'}
                                                    </h4>
                                                    <p className="twm-employer-address">
                                                        <i className="feather-map-pin" />
                                                        {employer.location || 'Location not specified'}
                                                    </p>
                                                    <div className="twm-employer-self-bottom">
                                                        <a className="site-button outline-primary">
                                                            Follow
                                                        </a>
                                                        <a className="site-button">
                                                            Send Message
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <h4 className="twm-s-title">About Company</h4>
                                    <p>
                                        {employer.description || 
                                         `${employer.name} is a leading company committed to excellence and innovation. 
                                          We provide great opportunities for career growth and development.`}
                                    </p>

                                    <div className="twm-two-part-section">
                                        <div className="row">
                                            <div className="col-lg-5 col-md-12">
                                                <h4 className="twm-s-title">Company Information</h4>
                                                <ul className="twm-employer-hilites">
                                                    <li>
                                                        <i className="fas fa-building" />
                                                        <span className="twm-title">Company Name</span>
                                                        <div>{employer.name}</div>
                                                    </li>
                                                    <li>
                                                        <i className="fas fa-map-marker-alt" />
                                                        <span className="twm-title">Location</span>
                                                        <div>{employer.location || 'Not specified'}</div>
                                                    </li>
                                                    <li>
                                                        <i className="fas fa-envelope" />
                                                        <span className="twm-title">Email</span>
                                                        <div>{employer.email}</div>
                                                    </li>
                                                    {employer.phone && (
                                                        <li>
                                                            <i className="fas fa-phone" />
                                                            <span className="twm-title">Phone</span>
                                                            <div>{employer.phone}</div>
                                                        </li>
                                                    )}
                                                    {employer.website && (
                                                        <li>
                                                            <i className="fas fa-globe" />
                                                            <span className="twm-title">Website</span>
                                                            <div>
                                                                <a href={employer.website} target="_blank" rel="noopener noreferrer">
                                                                    {employer.website}
                                                                </a>
                                                            </div>
                                                        </li>
                                                    )}
                                                    <li>
                                                        <i className="fas fa-calendar-alt" />
                                                        <span className="twm-title">Member Since</span>
                                                        <div>{new Date(employer.createdAt).toLocaleDateString()}</div>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="col-lg-7 col-md-12">
                                                <div className="twm-s-info-wrap">
                                                    <h4 className="twm-s-title">Company Stats</h4>
                                                    <div className="twm-employer-stats">
                                                        <div className="twm-employer-stat-item">
                                                            <div className="twm-stat-number">
                                                                {employer.jobCount || 0}
                                                            </div>
                                                            <div className="twm-stat-label">Active Jobs</div>
                                                        </div>
                                                        <div className="twm-employer-stat-item">
                                                            <div className="twm-stat-number">
                                                                {employer.applicationCount || 0}
                                                            </div>
                                                            <div className="twm-stat-label">Applications</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-lg-4 col-md-12 rightSidebar">
                                <SectionEmployersCandidateSidebar />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <SectionAvailableJobsList employerId={employerId} />
            <SectionOfficePhotos1 />
            <SectionOfficeVideo1 />
            <SectionShareProfile />

            <style jsx>{`
                .company-logo-placeholder {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 80px;
                    height: 80px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    border-radius: 50%;
                    color: white;
                }
                .company-initial {
                    font-size: 32px;
                    font-weight: bold;
                }
                .twm-employer-stats {
                    display: flex;
                    gap: 30px;
                    margin-top: 20px;
                }
                .twm-employer-stat-item {
                    text-align: center;
                }
                .twm-stat-number {
                    font-size: 32px;
                    font-weight: bold;
                    color: #2196F3;
                    margin-bottom: 5px;
                }
                .twm-stat-label {
                    font-size: 14px;
                    color: #666;
                }
            `}</style>
        </>
    )
}

export default EmployersDetail1Page;