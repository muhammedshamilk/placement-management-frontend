import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import "../../styles/dashboard.css";

import StatCard from "../../components/StatCard";

import {
    FaUserGraduate,
    FaBuilding,
    FaBriefcase,
    FaClipboardList,
    FaCalendarCheck,
    FaCheckCircle,
} from "react-icons/fa";

import { getOfficerDashboard } from "../../../services/dashboardService";

function OfficerDashboard() {

    const [stats, setStats] = useState(null);

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const data = await getOfficerDashboard();

            setStats(data);

        }

        catch (error) {

            console.log(error);

        }

    };

    if (!stats) {

        return (

            <div className="d-flex justify-content-center align-items-center vh-100">

                <div className="spinner-border text-primary"></div>

            </div>

        );

    }

    return (

        <div className="container-fluid">

            {/* ================= HEADER ================= */}

            <div className="dashboard-header">

                <div className="dashboard-header-left">

                    <small>

                        {new Date().toLocaleDateString("en-GB", {

                            weekday: "long",

                            day: "numeric",

                            month: "long",

                            year: "numeric",

                        })}

                    </small>

                    <h1>

                        Welcome Officer 👋

                    </h1>

                    <h4>

                        Placement Officer Dashboard

                    </h4>

                    <p>

                        Manage students, companies, jobs, interviews and placement activities from one place.

                    </p>

                </div>

                <div className="dashboard-header-right">

                    <div className="admin-logo">

                        PMS

                    </div>

                    <div>

                        <h5>

                            PlacementHub

                        </h5>

                        <small>

                            Officer Panel

                        </small>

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
                    value={stats.active_jobs}
                />

                <StatCard
                    title="Applications"
                    value={stats.total_applications}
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
                        {/* ================= RECRUITMENT ACTIVITY ================= */}

            <div className="analytics-section mt-4">

                <div className="section-title">

                    <h3>

                        Recruitment Activity

                    </h3>

                    <small>

                        Overall recruitment performance

                    </small>

                </div>

                <div className="row">

                    <div className="col-lg-4 mb-4">

                        <div className="activity-card">

                            <div className="activity-top">

                                <FaClipboardList className="activity-icon text-primary" />

                                <span>

                                    Applications

                                </span>

                            </div>

                            <h2>

                                {stats.total_applications}

                            </h2>

                            <small>

                                Total Applications

                            </small>

                            <div className="progress mt-4">

                                <div
                                    className="progress-bar bg-primary"
                                    style={{ width: "100%" }}
                                ></div>

                            </div>

                        </div>

                    </div>

                    <div className="col-lg-4 mb-4">

                        <div className="activity-card">

                            <div className="activity-top">

                                <FaCalendarCheck className="activity-icon text-warning" />

                                <span>

                                    Interviews

                                </span>

                            </div>

                            <h2>

                                {stats.total_interviews}

                            </h2>

                            <small>

                                Scheduled Interviews

                            </small>

                            <div className="progress mt-4">

                                <div
                                    className="progress-bar bg-warning"
                                    style={{
                                        width: `${stats.total_interviews > 0
                                            ? (stats.scheduled_interviews / stats.total_interviews) * 100
                                            : 0
                                            }%`
                                    }}
                                ></div>

                            </div>

                        </div>

                    </div>

                    <div className="col-lg-4 mb-4">

                        <div className="activity-card">

                            <div className="activity-top">

                                <FaCheckCircle className="activity-icon text-success" />

                                <span>

                                    Placement Rate

                                </span>

                            </div>

                            <h2>

                                {stats.total_students > 0
                                    ? Math.round(
                                        (stats.selected_students /
                                            stats.total_students) * 100
                                    )
                                    : 0}%

                            </h2>

                            <small>

                                Students Successfully Placed

                            </small>

                            <div className="progress mt-4">

                                <div
                                    className="progress-bar bg-success"
                                    style={{
                                        width: `${stats.total_students > 0
                                            ? (stats.selected_students /
                                                stats.total_students) * 100
                                            : 0
                                            }%`
                                    }}
                                ></div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            {/* ================= QUICK ACTIONS ================= */}

            <div className="quick-actions-card mt-4">

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <div>

                        <h3 className="fw-bold">

                            Quick Actions

                        </h3>

                        <small className="text-muted">

                            Frequently used officer tasks

                        </small>

                    </div>

                </div>

                <div className="quick-grid">

                    <Link
                        to="/officer/students"
                        className="quick-item"
                    >

                        <FaUserGraduate className="quick-icon" />

                        <span>

                            Students

                        </span>

                    </Link>

                    <Link
                        to="/officer/companies"
                        className="quick-item"
                    >

                        <FaBuilding className="quick-icon" />

                        <span>

                            Companies

                        </span>

                    </Link>

                    <Link
                        to="/officer/jobs"
                        className="quick-item"
                    >

                        <FaBriefcase className="quick-icon" />

                        <span>

                            Jobs

                        </span>

                    </Link>

                    <Link
                        to="/officer/applications"
                        className="quick-item"
                    >

                        <FaClipboardList className="quick-icon" />

                        <span>

                            Applications

                        </span>

                    </Link>

                    <Link
                        to="/officer/interviews"
                        className="quick-item"
                    >

                        <FaCalendarCheck className="quick-icon" />

                        <span>

                            Interviews

                        </span>

                    </Link>

                    <Link
                        to="/officer/reports"
                        className="quick-item"
                    >

                        <FaCheckCircle className="quick-icon" />

                        <span>

                            Reports

                        </span>

                    </Link>

                </div>

            </div>
                        {/* ================= ACTIVITY SUMMARY ================= */}

            <div className="row mt-4">

                <div className="col-lg-8 mb-4">

                    <div className="card shadow border-0 rounded-4 h-100">

                        <div className="card-body">

                            <div className="d-flex justify-content-between align-items-center mb-4">

                                <div>

                                    <h3 className="fw-bold">

                                        Activity Summary

                                    </h3>

                                    <small className="text-muted">

                                        Current placement activities

                                    </small>

                                </div>

                            </div>

                            <div className="timeline-item">

                                <div className="timeline-icon bg-primary">

                                    <FaClipboardList />

                                </div>

                                <div>

                                    <h6>

                                        Applications Received

                                    </h6>

                                    <small className="text-muted">

                                        {stats.total_applications} applications have been submitted.

                                    </small>

                                </div>

                            </div>

                            <div className="timeline-item">

                                <div className="timeline-icon bg-success">

                                    <FaCheckCircle />

                                </div>

                                <div>

                                    <h6>

                                        Students Selected

                                    </h6>

                                    <small className="text-muted">

                                        {stats.selected_students} students have been placed successfully.

                                    </small>

                                </div>

                            </div>

                            <div className="timeline-item">

                                <div className="timeline-icon bg-warning">

                                    <FaCalendarCheck />

                                </div>

                                <div>

                                    <h6>

                                        Scheduled Interviews

                                    </h6>

                                    <small className="text-muted">

                                        {stats.scheduled_interviews} interviews are currently scheduled.

                                    </small>

                                </div>

                            </div>

                            <div className="timeline-item">

                                <div className="timeline-icon bg-info">

                                    <FaBriefcase />

                                </div>

                                <div>

                                    <h6>

                                        Active Jobs

                                    </h6>

                                    <small className="text-muted">

                                        {stats.active_jobs} active jobs are available.

                                    </small>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

                <div className="col-lg-4 mb-4">

                    <div className="card shadow border-0 rounded-4 h-100">

                        <div className="card-body">

                            <h3 className="fw-bold mb-4">

                                System Overview

                            </h3>

                            <div className="mb-4">

                                <small className="text-muted">

                                    Placement Rate

                                </small>

                                <h2 className="text-success">

                                    {stats.total_students > 0

                                        ? Math.round(

                                            (stats.selected_students /

                                                stats.total_students) * 100

                                        )

                                        : 0}%

                                </h2>

                            </div>

                            <div className="mb-4">

                                <small className="text-muted">

                                    Active Companies

                                </small>

                                <h2 className="text-primary">

                                    {stats.total_companies}

                                </h2>

                            </div>

                            <div className="mb-4">

                                <small className="text-muted">

                                    Open Jobs

                                </small>

                                <h2 className="text-warning">

                                    {stats.active_jobs}

                                </h2>

                            </div>

                            <div>

                                <small className="text-muted">

                                    Pending Applications

                                </small>

                                <h2 className="text-danger">

                                    {stats.pending_applications}

                                </h2>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default OfficerDashboard;