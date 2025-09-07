import { NavLink } from "react-router-dom";
import JobZImage from "../../../../common/jobz-img";
import { publicUser } from "../../../../../globals/route-names";
import { useState, useEffect } from "react";
import { adminService } from "../../../../../services/adminService";

function SectionTopCompanies() {
    const [topEmployers, setTopEmployers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTopEmployers();
    }, []);

    const fetchTopEmployers = async () => {
        try {
            const result = await adminService.getMostActiveEmployers();
            if (result.success) {
                // Get top 8 employers for display
                setTopEmployers((result.employers || []).slice(0, 8));
            }
        } catch (error) {
            console.error('Failed to fetch top employers:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="section-full p-t120 site-bg-white twm-companies-wrap">
                <div className="section-head center wt-small-separator-outer">
                    <div className="wt-small-separator site-text-primary">
                        <div>Top Companies</div>
                    </div>
                    <h2 className="wt-title">Get hired in top companies</h2>
                </div>
                <div className="container">
                    <div className="text-center py-5">
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading companies...</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="section-full p-t120 site-bg-white twm-companies-wrap">
                {/* title="" START*/}
                <div className="section-head center wt-small-separator-outer">
                    <div className="wt-small-separator site-text-primary">
                        <div>Top Companies</div>
                    </div>
                    <h2 className="wt-title">Get hired in top companies</h2>
                </div>
                {/* title="" END*/}
                <div className="container">
                    <div className="section-content">
                        {topEmployers.length > 0 ? (
                            <div className="owl-carousel home-client-carousel2 owl-btn-vertical-center">
                                {topEmployers.map((employer, index) => (
                                    <div key={employer._id || index} className="item">
                                        <div className="ow-client-logo">
                                            <div className="client-logo client-logo-media">
                                                <NavLink to={publicUser.employer.LIST}>
                                                    <div className="company-logo-placeholder">
                                                        <span className="company-initial">
                                                            {employer.name ? employer.name.charAt(0).toUpperCase() : 'C'}
                                                        </span>
                                                        <div className="company-name">{employer.name}</div>
                                                        <div className="company-jobs">{employer.jobCount} jobs</div>
                                                    </div>
                                                </NavLink>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-5">
                                <i className="fas fa-building fa-3x text-muted mb-3"></i>
                                <h5>No companies available</h5>
                                <p className="text-muted">Companies will appear here once they start posting jobs.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <style jsx>{`
                .company-logo-placeholder {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    width: 120px;
                    height: 80px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    border-radius: 8px;
                    color: white;
                    text-decoration: none;
                    transition: transform 0.3s ease;
                }
                .company-logo-placeholder:hover {
                    transform: translateY(-5px);
                }
                .company-initial {
                    font-size: 24px;
                    font-weight: bold;
                    margin-bottom: 4px;
                }
                .company-name {
                    font-size: 12px;
                    font-weight: 600;
                    text-align: center;
                    margin-bottom: 2px;
                }
                .company-jobs {
                    font-size: 10px;
                    opacity: 0.8;
                }
            `}</style>
        </>
    )
}

export default SectionTopCompanies;