
import JobZImage from "../../../common/jobz-img";
import { NavLink, useLocation } from "react-router-dom";
import { setMenuActive } from "../../../../globals/constants";
import { admin, adminRoute, publicUser } from "../../../../globals/route-names";
import { useState } from "react";

function AdminSidebarSection(props) {
    const currentpath = useLocation().pathname;
    const [employerMenuOpen, setEmployerMenuOpen] = useState(false);

    const toggleEmployerMenu = (e) => {
        e.preventDefault();
        setEmployerMenuOpen(!employerMenuOpen);
    };

    return (
        <>
            <nav id="sidebar-admin-wraper" className={props.sidebarActive ? "" : "active"}>
                <div className="page-logo">
                    <NavLink to={publicUser.INITIAL}>
                        <JobZImage id="skin_page_logo" src="images/logo-dark.png" alt="" />
                    </NavLink>
                </div>

                <div className="admin-nav scrollbar-macosx">
                    <ul>
                        <li className={setMenuActive(currentpath, adminRoute(admin.DASHBOARD))}>
                            <NavLink to={adminRoute(admin.DASHBOARD)}>
                                <i className="fa fa-home" />
                                <span className="admin-nav-text">Dashboard</span>
                            </NavLink>
                        </li>

                        <li className={employerMenuOpen ? "nav-active" : ""}>
                            <a href="#" onClick={toggleEmployerMenu}>
                                <i className="fa fa-user-tie" />
                                <span className="admin-nav-text">Employers</span>
                            </a>
                            <ul className="sub-menu" style={{ display: employerMenuOpen ? 'block' : 'none' }}>
                                <li>
                                    <NavLink to={adminRoute(admin.CAN_MANAGE)}>
                                        <span className="admin-nav-text">All Submissions</span>
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to={adminRoute(admin.CAN_APPROVE)}>
                                        <span className="admin-nav-text">Approved</span>
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to={adminRoute(admin.CAN_REJECT)}>
                                        <span className="admin-nav-text">Rejected</span>
                                    </NavLink>
                                </li>
                            </ul>
                        </li>

                        <li>
                            <a href="#" data-bs-toggle="modal" data-bs-target="#logout-dash-profile">
                                <i className="fa fa-share-square" />
                                <span className="admin-nav-text">Logout</span>
                            </a>
                        </li>
                    </ul>
                </div>
            </nav>
        </>
    );
}

export default AdminSidebarSection;