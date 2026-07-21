import { Outlet } from "react-router-dom";
import { useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import "../styles/dashboard.css";

function DashboardLayout() {

    const [sidebarOpen, setSidebarOpen] = useState(true);

    const toggleSidebar = () => {

        setSidebarOpen(!sidebarOpen);

    };

    return (

        <div className="dashboard">

            <Sidebar isOpen={sidebarOpen} />

            <div
                className={`main-content ${sidebarOpen ? "shift" : ""}`}
            >

                <Navbar
                    toggleSidebar={toggleSidebar}
                />

                <div className="page-content">

                    <Outlet />

                </div>

            </div>

        </div>

    );

}

export default DashboardLayout;