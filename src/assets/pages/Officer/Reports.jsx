import { useEffect, useState } from "react";

import {
    FaUserGraduate,
    FaBuilding,
    FaBriefcase,
    FaClipboardList,
    FaCalendarCheck,
    FaUserCheck,
    FaUserTimes,
    FaChartLine,
    FaDownload,
    FaFilePdf,
    FaFileExcel,
} from "react-icons/fa";
import "../../styles/reports.css";
import { getOfficerDashboard } from "../../../services/dashboardService";

function Reports() {

    const [report, setReport] = useState(null);

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const data = await getOfficerDashboard();

            setReport(data);

        }

        catch (error) {

            console.log(error);

        }

    };

    if (!report) {

        return (

            <div className="container-fluid">

                <div className="text-center py-5">

                    <div className="spinner-border"></div>

                    <h5 className="mt-3">

                        Loading Reports...

                    </h5>

                </div>

            </div>

        );

    }

    const placementRate = report.total_students

        ? Math.round((report.selected_students / report.total_students) * 100)

        : 0;

    const interviewRate = report.total_interviews

        ? Math.round((report.scheduled_interviews / report.total_interviews) * 100)

        : 0;

    const applicationRate = report.total_jobs

        ? Math.round((report.total_applications / report.total_jobs) * 100)

        : 0;

    return (

        <div className="container-fluid">

            {/* ================= HEADER ================= */}

            <div className="analytics-header">

                <div>

                    <small>

                        Officer Analytics

                    </small>

                    <h1>

                        Placement Reports

                    </h1>

                    <p>

                        View overall placement statistics and recruitment performance.

                    </p>

                </div>

                <div className="analytics-icon">

                    <FaChartLine />

                </div>

            </div>
                        {/* ================= OVERVIEW ================= */}

            <div className="analytics-section">

                <div className="section-title">

                    <h3>

                        Overview

                    </h3>

                    <small>

                        Placement Management Summary

                    </small>

                </div>

                <div className="row">

                    <div className="col-xl-3 col-md-6 mb-4">

                        <div className="analytics-card blue">

                            <div className="analytics-top">

                                <FaUserGraduate className="analytics-card-icon" />

                                <span>

                                    Students

                                </span>

                            </div>

                            <h2>

                                {report.total_students}

                            </h2>

                            <small>

                                Registered Students

                            </small>

                        </div>

                    </div>

                    <div className="col-xl-3 col-md-6 mb-4">

                        <div className="analytics-card green">

                            <div className="analytics-top">

                                <FaBuilding className="analytics-card-icon" />

                                <span>

                                    Companies

                                </span>

                            </div>

                            <h2>

                                {report.total_companies}

                            </h2>

                            <small>

                                Partner Companies

                            </small>

                        </div>

                    </div>

                    <div className="col-xl-3 col-md-6 mb-4">

                        <div className="analytics-card orange">

                            <div className="analytics-top">

                                <FaBriefcase className="analytics-card-icon" />

                                <span>

                                    Jobs

                                </span>

                            </div>

                            <h2>

                                {report.total_jobs}

                            </h2>

                            <small>

                                Total Job Posts

                            </small>

                        </div>

                    </div>

                    <div className="col-xl-3 col-md-6 mb-4">

                        <div className="analytics-card purple">

                            <div className="analytics-top">

                                <FaClipboardList className="analytics-card-icon" />

                                <span>

                                    Applications

                                </span>

                            </div>

                            <h2>

                                {report.total_applications}

                            </h2>

                            <small>

                                Submitted Applications

                            </small>

                        </div>

                    </div>

                </div>

            </div>
                        {/* ================= PLACEMENT STATUS ================= */}

            <div className="analytics-section mt-4">

                <div className="section-title">

                    <h3>

                        Placement Performance

                    </h3>

                    <small>

                        Student placement statistics

                    </small>

                </div>

                <div className="row">

                    {/* Selected */}

                    <div className="col-xl-3 col-md-6 mb-4">

                        <div className="analytics-card success">

                            <div className="analytics-top">

                                <FaUserCheck className="analytics-card-icon"/>

                                <span>

                                    Selected

                                </span>

                            </div>

                            <h2>

                                {report.selected_students}

                            </h2>

                            <small>

                                Successfully Placed

                            </small>

                        </div>

                    </div>

                    {/* Rejected */}

                    <div className="col-xl-3 col-md-6 mb-4">

                        <div className="analytics-card danger">

                            <div className="analytics-top">

                                <FaUserTimes className="analytics-card-icon"/>

                                <span>

                                    Rejected

                                </span>

                            </div>

                            <h2>

                                {report.rejected_students}

                            </h2>

                            <small>

                                Applications Rejected

                            </small>

                        </div>

                    </div>

                    {/* Pending */}

                    <div className="col-xl-3 col-md-6 mb-4">

                        <div className="analytics-card warning">

                            <div className="analytics-top">

                                <FaClipboardList className="analytics-card-icon"/>

                                <span>

                                    Pending

                                </span>

                            </div>

                            <h2>

                                {report.pending_applications}

                            </h2>

                            <small>

                                Awaiting Review

                            </small>

                        </div>

                    </div>

                    {/* Scheduled */}

                    <div className="col-xl-3 col-md-6 mb-4">

                        <div className="analytics-card info">

                            <div className="analytics-top">

                                <FaCalendarCheck className="analytics-card-icon"/>

                                <span>

                                    Interviews

                                </span>

                            </div>

                            <h2>

                                {report.scheduled_interviews}

                            </h2>

                            <small>

                                Scheduled Interviews

                            </small>

                        </div>

                    </div>

                </div>

            </div>

            {/* ================= PERFORMANCE METRICS ================= */}

            <div className="analytics-section mt-4">

                <div className="section-title">

                    <h3>

                        Performance Metrics

                    </h3>

                    <small>

                        Overall recruitment performance

                    </small>

                </div>

                <div className="row">

                    <div className="col-lg-4 mb-4">

                        <div className="progress-card">

                            <h5>

                                Placement Rate

                            </h5>

                            <h2>

                                {placementRate}%

                            </h2>

                            <div className="progress mt-3">

                                <div

                                    className="progress-bar bg-success"

                                    style={{

                                        width:`${placementRate}%`

                                    }}

                                >

                                </div>

                            </div>

                        </div>

                    </div>

                    <div className="col-lg-4 mb-4">

                        <div className="progress-card">

                            <h5>

                                Interview Completion

                            </h5>

                            <h2>

                                {interviewRate}%

                            </h2>

                            <div className="progress mt-3">

                                <div

                                    className="progress-bar bg-primary"

                                    style={{

                                        width:`${interviewRate}%`

                                    }}

                                >

                                </div>

                            </div>

                        </div>

                    </div>

                    <div className="col-lg-4 mb-4">

                        <div className="progress-card">

                            <h5>

                                Application Ratio

                            </h5>

                            <h2>

                                {applicationRate}%

                            </h2>

                            <div className="progress mt-3">

                                <div

                                    className="progress-bar bg-warning"

                                    style={{

                                        width:`${applicationRate}%`

                                    }}

                                >

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>
                        {/* ================= EXPORT REPORTS ================= */}

            {/* ================= QUICK INSIGHTS ================= */}

<div className="analytics-section mt-4">

    <div className="section-title">

        <h3>

            Quick Insights

        </h3>

        <small>

            Live placement overview

        </small>

    </div>

    <div className="row">

        <div className="col-lg-4 mb-4">

            <div className="insight-card">

                <FaUserGraduate className="insight-icon text-primary"/>

                <div>

                    <h5>

                        Students

                    </h5>

                    <h2>

                        {report.total_students}

                    </h2>

                    <small>

                        Registered Students

                    </small>

                </div>

            </div>

        </div>

        <div className="col-lg-4 mb-4">

            <div className="insight-card">

                <FaBuilding className="insight-icon text-success"/>

                <div>

                    <h5>

                        Companies

                    </h5>

                    <h2>

                        {report.total_companies}

                    </h2>

                    <small>

                        Hiring Companies

                    </small>

                </div>

            </div>

        </div>

        <div className="col-lg-4 mb-4">

            <div className="insight-card">

                <FaBriefcase className="insight-icon text-warning"/>

                <div>

                    <h5>

                        Active Jobs

                    </h5>

                    <h2>

                        {report.active_jobs}

                    </h2>

                    <small>

                        Open Positions

                    </small>

                </div>

            </div>

        </div>

        <div className="col-lg-4 mb-4">

            <div className="insight-card">

                <FaClipboardList className="insight-icon text-info"/>

                <div>

                    <h5>

                        Applications

                    </h5>

                    <h2>

                        {report.total_applications}

                    </h2>

                    <small>

                        Total Applications

                    </small>

                </div>

            </div>

        </div>

        <div className="col-lg-4 mb-4">

            <div className="insight-card">

                <FaUserCheck className="insight-icon text-success"/>

                <div>

                    <h5>

                        Selected

                    </h5>

                    <h2>

                        {report.selected_students}

                    </h2>

                    <small>

                        Successfully Placed

                    </small>

                </div>

            </div>

        </div>

        <div className="col-lg-4 mb-4">

            <div className="insight-card">

                <FaCalendarCheck className="insight-icon text-danger"/>

                <div>

                    <h5>

                        Interviews

                    </h5>

                    <h2>

                        {report.scheduled_interviews}

                    </h2>

                    <small>

                        Scheduled Interviews

                    </small>

                </div>

            </div>

        </div>

    </div>

</div>
{/* ================= SYSTEM STATUS ================= */}

<div className="analytics-section mt-4 mb-5">

    <div className="section-title">

        <h3>

            System Status

        </h3>

        <small>

            Overall placement management health

        </small>

    </div>

    <div className="row">

        <div className="col-lg-6 mb-4">

            <div className="status-card">

                <div className="status-icon bg-success">

                    ✓

                </div>

                <div>

                    <h5>

                        Student Database

                    </h5>

                    <p>

                        Student records are active and available.

                    </p>

                </div>

            </div>

        </div>

        <div className="col-lg-6 mb-4">

            <div className="status-card">

                <div className="status-icon bg-primary">

                    ✓

                </div>

                <div>

                    <h5>

                        Recruitment

                    </h5>

                    <p>

                        Companies are actively recruiting students.

                    </p>

                </div>

            </div>

        </div>

        <div className="col-lg-6 mb-4">

            <div className="status-card">

                <div className="status-icon bg-warning text-dark">

                    ✓

                </div>

                <div>

                    <h5>

                        Placement Activities

                    </h5>

                    <p>

                        Job applications are being processed.

                    </p>

                </div>

            </div>

        </div>

        <div className="col-lg-6 mb-4">

            <div className="status-card">

                <div className="status-icon bg-info">

                    ✓

                </div>

                <div>

                    <h5>

                        Interview Process

                    </h5>

                    <p>

                        Interviews are scheduled and ongoing.

                    </p>

                </div>

            </div>

        </div>

    </div>

</div>

</div>

);

}

export default Reports;