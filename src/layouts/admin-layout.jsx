
import YesNoPopup from "../app/common/popups/popup-yes-no";
import AdminHeaderSection from "../app/pannels/admin/common/admin-header";
import AdminSidebarSection from "../app/pannels/admin/common/admin-sidebar";

import { popupType, loadScript } from "../globals/constants";
import { useState, useEffect } from "react";
import AdminRoutes from "../routing/admin-routes";
import "../admin-fix.css";

function AdminLayout() {

    const [sidebarActive, setSidebarActive] = useState(true);

    useEffect(() => {
        loadScript("js/custom.js");
        loadScript("js/bootstrap.min.js");
    }, []);

    const handleSidebarCollapse = () => {
        setSidebarActive(!sidebarActive);
    }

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