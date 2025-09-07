
import { useState, useEffect } from "react";
import JobZImage from "../../../common/jobz-img";
import authService from "../../../../services/authService";

function AdminHeaderSection(props) {
    const [adminUser, setAdminUser] = useState(null);

    useEffect(() => {
        // Get admin user data from localStorage
        const storedUser = authService.getStoredUser();
        if (storedUser && storedUser.role === 'admin') {
            setAdminUser(storedUser);
        }
    }, []);
    return (
        <>
            <header id="header-admin-wrap" className="header-admin-fixed">
                {/* Header Start */}
                <div id="header-admin" className={props.sidebarActive ? "" : "active"}>
                    <div className="container">
                        {/* Left Side Content */}
                        <div className="header-left">
                            <div className="nav-btn-wrap">
                                <button type="button" className="nav-btn-admin" id="sidebarCollapse" onClick={props.onClick} style={{border: 'none', background: 'transparent', cursor: 'pointer'}}>
                                    <span className="fa fa-angle-left" />
                                </button>
                            </div>
                        </div>
                        {/* Left Side Content End */}

                        {/* Right Side Content */}
                        <div className="header-right">
                            <ul className="header-widget-wrap">
                                {/*Message*/}

                                {/*Notification*/}
                                <li className="header-widget dashboard-noti-dropdown">
                                    <div className="dropdown">
                                        <a href="#" className="dropdown-toggle jobzilla-admin-notification" id="ID-NOTI_dropdown" data-bs-toggle="dropdown">
                                            <i className="far fa-bell" />
                                            <span className="notification-animate">8</span>
                                        </a>
                                        <div className="dropdown-menu" aria-labelledby="ID-NOTI_dropdown">
                                            <div className="dashboard-widgets-header">You have 7 notifications</div>
                                            <div className="noti-list dashboard-widget-scroll">
                                                <ul>
                                                    <li>
                                                        <a href="#">
                                                            <span className="noti-icon"><i className="far fa-bell" /></span>
                                                            <span className="noti-texting">Devid applied for <b>WebDesigner</b> </span>
                                                        </a>
                                                    </li>

                                                    <li>
                                                        <a href="#">
                                                            <span className="noti-icon"><i className="far fa-bell" /></span>
                                                            <span className="noti-texting">Nikol sent you a message. </span>
                                                        </a>
                                                    </li>

                                                    <li>
                                                        <a href="#">
                                                            <span className="noti-icon"><i className="far fa-bell" /></span>
                                                            <span className="noti-texting">lucy bookmarked your <b>SEO Expert</b> Job! </span>
                                                        </a>
                                                    </li>

                                                    <li>
                                                        <a href="#">
                                                            <span className="noti-icon"><i className="far fa-bell" /></span>
                                                            <span className="noti-texting">Your job for <b>teacher</b> has been approved! </span>
                                                        </a>
                                                    </li>

                                                    <li>
                                                        <a href="#">
                                                            <span className="noti-icon"><i className="far fa-bell" /></span>
                                                            <span className="noti-texting">Tharun applied for <b>Team Leader</b>. </span>
                                                        </a>
                                                    </li>
                                                </ul>

                                                <div className="noti-view-all">
                                                    <a href="#">View All</a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </li>

                                {/*Account*/}
                                <li className="header-widget">
                                    <div className="dashboard-user-section">
                                        <div className="listing-user">
                                            <div className="dropdown">
                                                <a href="#" className="dropdown-toggle" id="ID-ACCOUNT_dropdown" data-bs-toggle="dropdown">
                                                    <div className="user-info">
                                                        <span className="user-avatar">
                                                            <JobZImage 
                                                                src={adminUser?.profilePicture || "images/user-avtar/pic4.jpg"} 
                                                                alt={adminUser?.name || "Admin"} 
                                                            />
                                                        </span>
                                                        <span className="user-name">
                                                            {adminUser?.name || 'Admin'}
                                                        </span>
                                                    </div>
                                                </a>
                                                <div className="dropdown-menu" aria-labelledby="ID-ACCOUNT_dropdown">
                                                    <ul>
                                                        <li><a href="#"><i className="fa fa-user" />Profile</a></li>
                                                        <li><a href="#"><i className="fa fa-cog" />Settings</a></li>
                                                        <li>
                                                            <a 
                                                                href="#" 
                                                                onClick={(e) => {
                                                                    e.preventDefault();
                                                                    authService.logout();
                                                                    window.location.href = '/admin-login';
                                                                }}
                                                            >
                                                                <i className="fa fa-sign-out-alt" />Logout
                                                            </a>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        {/* Right Side Content End */}
                    </div>
                </div>
                {/* Header End */}
            </header>

        </>
    )
}

export default AdminHeaderSection;