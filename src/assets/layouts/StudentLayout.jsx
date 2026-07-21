import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/dashboard.css";

function StudentLayout() {

    return (

        <div className="dashboard">

            <Sidebar role="student" />

            <div className="main-content">

                <Navbar
                    title="Student Dashboard"
                />

                <div className="page-content">

                    <Outlet />

                </div>

            </div>

        </div>

    );

}

export default StudentLayout;