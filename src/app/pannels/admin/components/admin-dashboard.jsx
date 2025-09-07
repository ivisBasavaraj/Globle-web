
import { useState, useEffect } from "react";
import JobZImage from "../../../common/jobz-img";
import CountUp from "react-countup";
import SectionCandidateProfileViews from "../../candidate/sections/dashboard/section-can-profile-views";
import AdminDashboardActivityChart from "../common/admin-graph";
import adminService from "../../../../services/adminService";

function AdminDashboardPage() {
    const [dashboardStats, setDashboardStats] = useState({
        totalCandidates: 0,
        totalEmployers: 0,
        activeJobs: 0,
        totalApplications: 0
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchDashboardStats();
    }, []);

    const fetchDashboardStats = async () => {
        try {
            setLoading(true);
            const result = await adminService.getDashboardStats();
            
            if (result.success) {
                setDashboardStats({
                    totalCandidates: result.stats.totalCandidates || 0,
                    totalEmployers: result.stats.totalEmployers || 0,
                    activeJobs: result.stats.activeJobs || 0,
                    totalApplications: result.stats.totalApplications || 0
                });
                setError('');
            } else {
                setError(result.message || 'Failed to fetch dashboard statistics');
                // Fallback to default values if API fails
                setDashboardStats({
                    totalCandidates: 0,
                    totalEmployers: 0,
                    activeJobs: 0,
                    totalApplications: 0
                });
            }
        } catch (err) {
            setError('Network error occurred while fetching dashboard data');
            console.error('Dashboard stats error:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="wt-admin-right-page-header clearfix">
                <h2>Admin Dashboard</h2>
                {error && (
                    <div className="alert alert-warning mt-2" role="alert">
                        <small>{error}</small>
                    </div>
                )}
                

            </div>

            <div className="twm-dash-b-blocks mb-5">
                <div className="row">
                    <div className="col-xl-3 col-lg-6 col-md-12 mb-3">
                        <div className="panel panel-default">
                            <div className="panel-body wt-panel-body gradi-1 dashboard-card ">
                                <div className="wt-card-wrap">
                                    <div className="wt-card-icon">
                                        <i className="far fa-address-book" />
                                    </div>

                                    <div className="wt-card-right wt-total-active-listing counter ">
                                        {loading ? (
                                            <div className="spinner-border spinner-border-sm" role="status">
                                                <span className="sr-only">Loading...</span>
                                            </div>
                                        ) : (
                                            <CountUp end={dashboardStats.totalCandidates} duration={2} />
                                        )}
                                    </div>

                                    <div className="wt-card-bottom ">
                                        <h4 className="m-b0">Total Candidates</h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-xl-3 col-lg-6 col-md-12 mb-3">
                        <div className="panel panel-default">
                            <div className="panel-body wt-panel-body gradi-2 dashboard-card ">
                                <div className="wt-card-wrap">
                                    <div className="wt-card-icon">
                                        <i className="far fa-file-alt" />
                                    </div>

                                    <div className="wt-card-right  wt-total-listing-view counter ">
                                        {loading ? (
                                            <div className="spinner-border spinner-border-sm" role="status">
                                                <span className="sr-only">Loading...</span>
                                            </div>
                                        ) : (
                                            <CountUp end={dashboardStats.totalEmployers} duration={2} />
                                        )}
                                    </div>

                                    <div className="wt-card-bottom">
                                        <h4 className="m-b0">Total Employers</h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-xl-3 col-lg-6 col-md-12 mb-3">
                        <div className="panel panel-default">
                            <div className="panel-body wt-panel-body gradi-3 dashboard-card ">
                                <div className="wt-card-wrap">
                                    <div className="wt-card-icon">
                                        <i className="far fa-envelope" />
                                    </div>
                                    
                                    <div className="wt-card-right wt-total-listing-review counter ">
                                        {loading ? (
                                            <div className="spinner-border spinner-border-sm" role="status">
                                                <span className="sr-only">Loading...</span>
                                            </div>
                                        ) : (
                                            <CountUp end={dashboardStats.activeJobs} duration={2} />
                                        )}
                                    </div>

                                    <div className="wt-card-bottom">
                                        <h4 className="m-b0">Active Jobs</h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-xl-3 col-lg-6 col-md-12 mb-3">
                        <div className="panel panel-default">
                            <div className="panel-body wt-panel-body gradi-4 dashboard-card ">
                                <div className="wt-card-wrap">
                                    <div className="wt-card-icon">
                                        <i className="far fa-bell" />
                                    </div>

                                    <div className="wt-card-right wt-total-listing-bookmarked counter ">
                                        {loading ? (
                                            <div className="spinner-border spinner-border-sm" role="status">
                                                <span className="sr-only">Loading...</span>
                                            </div>
                                        ) : (
                                            <CountUp end={dashboardStats.totalApplications} duration={2} />
                                        )}
                                    </div>

                                    <div className="wt-card-bottom">
                                        <h4 className="m-b0">Applications</h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="twm-pro-view-chart-wrap">
                <div className="row">
                    <div className="col-lg-12 col-md-12 col-12 mb-4">
                        <AdminDashboardActivityChart />
                    </div>
                </div>
            </div>
        </>
    );
}

export default AdminDashboardPage;