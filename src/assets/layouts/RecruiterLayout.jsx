import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/dashboard.css";

function RecruiterLayout() {

    return (

        <div className="dashboard">

            <Sidebar role="recruiter" />

            <div className="main-content">

                <Navbar
                    title="Recruiter Dashboard"
                />

                <div className="page-content">

                    <Outlet />

                </div>

            </div>

        </div>

    );

}

export default RecruiterLayout;