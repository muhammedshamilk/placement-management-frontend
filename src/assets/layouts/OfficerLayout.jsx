import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/dashboard.css";

function OfficerLayout() {

    return (

        <div className="dashboard">

            <Sidebar role="officer" />

            <div className="main-content">

                <Navbar
                    title="Placement Officer Dashboard"
                />

                <div className="page-content">

                    <Outlet />

                </div>

            </div>

        </div>

    );

}

export default OfficerLayout;