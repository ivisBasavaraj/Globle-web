
import YesNoPopup from "../app/common/popups/popup-yes-no";
import AdminHeaderSection from "../app/pannels/admin/common/admin-header";
import AdminSidebarSection from "../app/pannels/admin/common/admin-sidebar";

import { popupType, loadScript } from "../globals/constants";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import AdminRoutes from "../routing/admin-routes";
import authService from "../services/authService";
import "../admin-fix.css";

function AdminLayout() {

    const [sidebarActive, setSidebarActive] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState(null);
    const location = useLocation();

    useEffect(() => {
        loadScript("js/custom.js");
        loadScript("js/bootstrap.min.js");
        
        // Check authentication status
        const authenticated = authService.isAuthenticated();
        const userData = authService.getStoredUser();
        
        setIsAuthenticated(authenticated);
        setUser(userData);
        
        // If authenticated and user is admin, allow access
        if (authenticated && userData && userData.role === 'admin') {
            setIsAuthenticated(true);
        } else {
            setIsAuthenticated(false);
        }
    }, [location]);

    const handleSidebarCollapse = () => {
        setSidebarActive(!sidebarActive);
    }

    // If not authenticated or not admin, show login page (handled by AdminRoutes)
    if (!isAuthenticated || !user || user.role !== 'admin') {
        return (
            <div className="page-wraper">
                <AdminRoutes />
            </div>
        );
    }

    // If authenticated admin, show full admin interface
    return (
        <>
            <div className="page-wraper">

                <AdminHeaderSection onClick={handleSidebarCollapse} sidebarActive={sidebarActive} />
                <AdminSidebarSection sidebarActive={sidebarActive} />

                <div id="content" className={sidebarActive ? "" : "active"} key="admin-content">
                    <div className="content-admin-main">
                        <AdminRoutes />
                    </div>
                </div>

                <YesNoPopup id="logout-dash-profile" type={popupType.LOGOUT} msg={"Are you sure you want to logout?"} />
            </div>
        </>
    )
}

export default AdminLayout;