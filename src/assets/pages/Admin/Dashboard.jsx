import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import {
    FaUsers,
    FaBuilding,
    FaBriefcase,
    FaCalendarCheck,
    FaUserGraduate,
    FaUserTie,
    FaClipboardList,
    FaCheckCircle,
} from "react-icons/fa";

import { getAdminDashboard } from "../../../services/dashboardService";

import StatCard from "../../components/StatCard";



function AdminDashboard() {

    const [stats, setStats] = useState(null);

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const data = await getAdminDashboard();

            setStats(data);

        }

        catch (err) {

            console.log(err);

        }

    };

    if (!stats) {

        return (

            <div className="d-flex justify-content-center align-items-center vh-100">

                <div className="spinner-border text-dark"></div>

            </div>

        );

    }

    return (

        <div className="container-fluid">

            {/* ================= HEADER ================= */}

            <div className="card border-0 shadow-sm rounded-4 mb-4">

    <div className="card-body d-flex justify-content-between align-items-center">

        <div>

            <h2 className="fw-bold mb-1">

                Admin Dashboard

            </h2>

            <p className="text-muted mb-0">

                Welcome back! Manage students, recruiters, jobs and placement activities from one place.

            </p>

        </div>

        <div className="text-end">

            <small className="text-secondary d-block">

                {new Date().toLocaleDateString("en-GB", {

                    weekday: "long",

                    day: "numeric",

                    month: "long",

                    year: "numeric",

                })}

            </small>

            <span className="badge bg-dark px-3 py-2 mt-2">

                Administrator

            </span>

        </div>

    </div>

</div>
            {/* ================= STATISTICS ================= */}

            <div className="row">

    <StatCard
        title="Students"
        value={stats.total_students}
    />

    <StatCard
        title="Companies"
        value={stats.total_companies}
    />

    <StatCard
        title="Jobs"
        value={stats.total_jobs}
    />

    <StatCard
        title="Applications"
        value={stats.total_applications}
    />

    <StatCard
        title="Recruiters"
        value={stats.total_recruiters}
    />

    <StatCard
        title="Officers"
        value={stats.total_officers}
    />

    <StatCard
        title="Interviews"
        value={stats.total_interviews}
    />

    <StatCard
        title="Selected"
        value={stats.selected_students}
    />

</div>

            {/* ================= MANAGEMENT SECTION ================= */}

            <div className="row mt-4">{/* ================= STUDENT MANAGEMENT ================= */}

<div className="col-lg-6 mb-4">

    <div className="management-card">

        <div className="management-top">

            <div className="management-icon bg-primary">

                <FaUserGraduate />

            </div>

            <div>

                <h3>

                    Student Management

                </h3>

                <small>

                    Manage student profiles and records

                </small>

            </div>

        </div>

        <hr />

        <div className="management-stats">

            <div>

                <h2>

                    {stats.total_students}

                </h2>

                <span>

                    Total Students

                </span>

            </div>

            <div>

                <h2>

                    {stats.selected_students}

                </h2>

                <span>

                    Selected

                </span>

            </div>

        </div>

        <div className="management-buttons">

            <Link

                to="/admin/students"

                className="btn btn-dark"

            >

                View Students

            </Link>

            <Link

                to="/admin/students"

                className="btn btn-outline-primary"

            >

                Manage Profiles

            </Link>

        </div>

    </div>

</div>

{/* ================= COMPANY MANAGEMENT ================= */}

<div className="col-lg-6 mb-4">

    <div className="management-card">

        <div className="management-top">

            <div className="management-icon bg-success">

                <FaBuilding />

            </div>

            <div>

                <h3>

                    Company Management

                </h3>

                <small>

                    Registered companies & recruiters

                </small>

            </div>

        </div>

        <hr />

        <div className="management-stats">

            <div>

                <h2>

                    {stats.total_companies}

                </h2>

                <span>

                    Companies

                </span>

            </div>

            <div>

                <h2>

                    {stats.total_recruiters}

                </h2>

                <span>

                    Recruiters

                </span>

            </div>

        </div>

        <div className="management-buttons">

            <Link

                to="/admin/companies"

                className="btn btn-dark"

            >

                View Companies

            </Link>



        </div>

    </div>

</div>

<div className="row">
    {/* ================= PLACEMENT MANAGEMENT ================= */}

<div className="col-lg-6 mb-4">

    <div className="management-card">

        <div className="management-top">

            <div className="management-icon bg-warning">

                <FaBriefcase />

            </div>

            <div>

                <h3>

                    Placement Management

                </h3>

                <small>

                    Jobs, Applications & Interviews

                </small>

            </div>

        </div>

        <hr />

        <div className="management-stats">

            <div>

                <h2>

                    {stats.total_jobs}

                </h2>

                <span>

                    Jobs

                </span>

            </div>

            <div>

                <h2>

                    {stats.total_applications}

                </h2>

                <span>

                    Applications

                </span>

            </div>

            <div>

                <h2>

                    {stats.total_interviews}

                </h2>

                <span>

                    Interviews

                </span>

            </div>

        </div>

        <div className="management-buttons">

            <Link
                to="/admin/jobs"
                className="btn btn-dark"
            >

                Manage Jobs

            </Link>

            <Link
                to="/admin/applications"
                className="btn btn-outline-warning"
            >

                Applications

            </Link>

            <Link
                to="/admin/interviews"
                className="btn btn-outline-dark"
            >

                Interviews

            </Link>

        </div>

    </div>

</div>

{/* ================= USER MANAGEMENT ================= */}

<div className="col-lg-6 mb-4">

    <div className="management-card">

        <div className="management-top">

            <div className="management-icon bg-info">

                <FaUsers />

            </div>

            <div>

                <h3>

                    User Management

                </h3>

                <small>

                    Manage all system users

                </small>

            </div>

        </div>

        <hr />

        <div className="management-stats">

            <div>

                <h2>

                    {stats.total_students}

                </h2>

                <span>

                    Students

                </span>

            </div>

            <div>

                <h2>

                    {stats.total_recruiters}

                </h2>

                <span>

                    Recruiters

                </span>

            </div>

            <div>

                <h2>

                    {stats.total_officers}

                </h2>

                <span>

                    Officers

                </span>

            </div>

        </div>

        <div className="management-buttons">

            <Link
                to="/admin/users"
                className="btn btn-dark"
            >

                Manage Users

            </Link>

            <Link
                to="/admin/users/create"
                className="btn btn-outline-info"
            >

                Create User

            </Link>

        </div>

    </div>

</div>

</div>

{/* ================= QUICK ACTIONS ================= */}

<div className="quick-actions-card mt-3">

    <h3 className="mb-4">

        Quick Actions

    </h3>

    <div className="quick-grid">

        <Link
            to="/admin/users/create"
            className="quick-item"
        >

            <FaUsers className="quick-icon" />

            <span>

                Add User

            </span>

        </Link>

        <Link
            to="/admin/companies"
            className="quick-item"
        >

            <FaBuilding className="quick-icon" />

            <span>

                Companies

            </span>

        </Link>

        <Link
            to="/admin/jobs"
            className="quick-item"
        >

            <FaBriefcase className="quick-icon" />

            <span>

                Jobs

            </span>

        </Link>

        <Link
            to="/admin/interviews"
            className="quick-item"
        >

            <FaCalendarCheck className="quick-icon" />

            <span>

                Interviews

            </span>

        </Link>

    </div>

</div>
</div>

</div>

);

}

export default AdminDashboard;