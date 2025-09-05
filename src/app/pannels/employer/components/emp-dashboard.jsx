import CountUp from "react-countup";
import RecentJobPosts from "./recent-job-post";
import EmployerDashboardJobFunnelChart from "../common/emp-graph";
import { useState, useEffect } from "react";
import { useAuth } from "../../../../hooks/useAuth";
import { jobService } from "../../../../services/jobService";
import { applicationService } from "../../../../services/applicationService";

function EmpDashboardPage() {
    const { user } = useAuth();
    const [stats, setStats] = useState({
        totalJobs: 0,
        activeJobs: 0,
        totalApplications: 0,
        shortlisted: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user?.id) {
            fetchDashboardStats();
        }
    }, [user]);

    const fetchDashboardStats = async () => {
        try {
            // Fetch jobs
            const jobsResult = await jobService.getEmployerJobs(user.id);
            const jobs = jobsResult.success ? jobsResult.jobs : [];
            
            // Fetch applications
            const appsResult = await applicationService.getEmployerApplications(user.id);
            const applications = appsResult.success ? appsResult.applications : [];
            
            // Calculate stats
            const totalJobs = jobs.length;
            const activeJobs = jobs.filter(job => job.isPublished).length;
            const totalApplications = applications.length;
            const shortlisted = applications.filter(app => 
                app.status === 'review' || 
                app.status === 'interview' || 
                app.status === 'offer'
            ).length;
            
            setStats({
                totalJobs,
                activeJobs,
                totalApplications,
                shortlisted
            });
        } catch (error) {
            console.error('Error fetching dashboard stats:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="wt-admin-right-page-header clearfix">
                <h2>Welcome, {user?.name || 'Employer'}</h2>
                {loading && <p className="text-muted">Loading dashboard...</p>}
            </div>

            <div className="twm-dash-b-blocks mb-5">
                <div className="row">
                    <div className="col-xl-3 col-lg-6 col-md-12 mb-3">
                        <div className="panel panel-default">
                            <div className="panel-body wt-panel-body gradi-1 dashboard-card ">
                                <div className="wt-card-wrap">
                                    <div className="wt-card-icon"><i className="far fa-address-book" /></div>
                                    <div className="wt-card-right wt-total-active-listing counter ">
                                        <CountUp end={stats.totalJobs} duration={2} />
                                    </div>

                                    <div className="wt-card-bottom ">
                                        <h4 className="m-b0">Total Jobs Posted</h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-xl-3 col-lg-6 col-md-12 mb-3">
                        <div className="panel panel-default">
                            <div className="panel-body wt-panel-body gradi-1 dashboard-card ">
                                <div className="wt-card-wrap">
                                    <div className="wt-card-icon"><i className="far fa-address-book" /></div>
                                    <div className="wt-card-right wt-total-active-listing counter ">
                                        <CountUp end={stats.activeJobs} duration={2} />
                                    </div>

                                    <div className="wt-card-bottom ">
                                        <h4 className="m-b0">Active Jobs</h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-xl-3 col-lg-6 col-md-12 mb-3">
                        <div className="panel panel-default">
                            <div className="panel-body wt-panel-body gradi-2 dashboard-card ">
                                <div className="wt-card-wrap">
                                    <div className="wt-card-icon"><i className="far fa-file-alt" /></div>
                                    <div className="wt-card-right  wt-total-listing-view counter ">
                                        <CountUp end={stats.totalApplications} duration={2} />
                                    </div>

                                    <div className="wt-card-bottom">
                                        <h4 className="m-b0">Total Applications</h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-xl-3 col-lg-6 col-md-12 mb-3">
                        <div className="panel panel-default">
                            <div className="panel-body wt-panel-body gradi-4 dashboard-card ">
                                <div className="wt-card-wrap">
                                    <div className="wt-card-icon"><i className="far fa-bell" /></div>
                                    <div className="wt-card-right wt-total-listing-bookmarked counter ">
                                        <CountUp end={stats.shortlisted} duration={2} />
                                    </div>
                                    
                                    <div className="wt-card-bottom">
                                        <h4 className="m-b0">Shortlisted</h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="twm-pro-view-chart-wrap">
                <div className="row">
                    <div className="col-lg-6 col-md-12 col-12 mb-4">
                        <EmployerDashboardJobFunnelChart />
                    </div>

                    <div className="col-lg-6 col-md-12 col-12 mb-4">
                        <RecentJobPosts/>
                    </div>
                </div>
            </div>
        </>
    )
}

export default EmpDashboardPage;