import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    FaBriefcase,
    FaClipboardList,
    FaUserCheck,
    FaCalendarCheck,
    FaCheckCircle,
    FaClock,
    FaArrowRight,
} from "react-icons/fa";

import { getRecruiterDashboard } from "../../../services/dashboardService";

import "../../styles/RecruiterDashboard.css";
function StatCard({ icon, title, value }) {

    return (

        <div className="col-lg-4 col-md-6 mb-4">

            <div className="stat-card">

                <div className="stat-icon">

                    {icon}

                </div>

                <div>

                    <p className="stat-title">

                        {title}

                    </p>

                    <h2 className="stat-value">

                        {value}

                    </h2>

                </div>

            </div>

        </div>

    );

}
function RecruiterDashboard() {

    const [dashboard, setDashboard] = useState(null);

    useEffect(() => {
        loadDashboard();
    }, []);
const loadDashboard = async () => {

    try {

        const data = await getRecruiterDashboard();

        console.log(data);

        setDashboard(data);

    } catch (error) {

        console.log(error);

    }

};
  

   if (!dashboard) {

    return (

        <div className="d-flex justify-content-center align-items-center vh-100">

            <div className="spinner-border text-dark"></div>

        </div>

    );

}

    return (

    <div className="container-fluid recruiter-dashboard">

        {/* Header */}

        <div className="dashboard-header">
            <div>

    <small>

        {new Date().toLocaleDateString("en-GB", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
        })}

    </small>

    <h4>{dashboard.company_name}</h4>

</div>

            <div>
<h2>

    Welcome Back 👋

</h2>

<h5 className="mt-2">

    {dashboard.company_name}

</h5>

<p>

    Manage jobs, applicants and interviews from one place.

</p>

                
            </div>

            <div className="company-box">

    {dashboard.logo ? (

        <img
            src={dashboard.logo}
            alt="Company Logo"
            className="company-dashboard-logo"
        />

    ) : (

        <div className="company-dashboard-placeholder">

            {dashboard.company_name.charAt(0)}

        </div>

    )}

    <div>

        <small className="text-muted">

            COMPANY

        </small>

        <h4 className="mb-0">

            {dashboard.company_name}

        </h4>

    </div>

</div>

        </div>

        {/* Statistics */}

        <div className="row mt-4">

            <StatCard
                icon={<FaBriefcase />}
                title="Jobs Posted"
                value={dashboard.jobs_posted}
            />

            <StatCard
                icon={<FaClock />}
                title="Active Jobs"
                value={dashboard.active_jobs}
            />

            <StatCard
                icon={<FaClipboardList />}
                title="Applications"
                value={dashboard.applications_received}
            />

            <StatCard
                icon={<FaUserCheck />}
                title="Shortlisted"
                value={dashboard.shortlisted_candidates}
            />

            <StatCard
                icon={<FaCalendarCheck />}
                title="Interviews"
                value={dashboard.interviews_scheduled}
            />

            <StatCard
                icon={<FaCheckCircle />}
                title="Selected"
                value={dashboard.selected_candidates}
            />

        </div>

        {/* Bottom Section */}

        <div className="row mt-4">

            {/* Recruitment Summary */}

            <div className="col-lg-8">

                <div className="summary-card">

                    <h4>

                        Recruitment Summary

                    </h4>

                    <div className="summary-grid">

                        <div>

                            <span>

                                Pending

                            </span>

                            <h2>

                                {dashboard.pending_applications}

                            </h2>

                        </div>

                        <div>

                            <span>

                                Under Review

                            </span>

                            <h2>

                                {dashboard.under_review}

                            </h2>

                        </div>

                        <div>

                            <span>

                                Rejected

                            </span>

                            <h2>

                                {dashboard.rejected_candidates}

                            </h2>

                        </div>

                    </div>

                </div>

            </div>

            {/* Quick Actions */}

            <div className="col-lg-4">

                <div className="quick-card">

                    <h4>

                        Quick Actions

                    </h4>

                    <Link
                        to="/recruiter/jobs/create"
                        className="quick-btn"
                    >

                        Post New Job

                        <FaArrowRight />

                    </Link>

                    <Link
                        to="/recruiter/company"
                        className="quick-btn"
                    >

                        Company Profile

                        <FaArrowRight />

                    </Link>

                    <Link
                        to="/recruiter/interviews"
                        className="quick-btn"
                    >

                        Manage Interviews

                        <FaArrowRight />

                    </Link>

                </div>

            </div>

        </div>

    </div>

);
}
export default RecruiterDashboard;