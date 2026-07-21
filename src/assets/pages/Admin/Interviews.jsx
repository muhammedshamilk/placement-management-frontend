import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    FaCalendarAlt,
    FaClock,
    FaBuilding,
    FaUserGraduate,
    FaVideo,
    FaSearch,
} from "react-icons/fa";

import {
    getInterviews,
    deleteInterview,
} from "../../../services/interviewService";

function Interviews() {

    const [interviews, setInterviews] = useState([]);

    const [search, setSearch] = useState("");

    useEffect(() => {

        loadInterviews();

    }, []);

    const loadInterviews = async () => {

        try {

            const data = await getInterviews();

            setInterviews(data);

        }

        catch (err) {

            console.log(err);

        }

    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this interview?"))
            return;

        try {

            await deleteInterview(id);

            loadInterviews();

        }

        catch (err) {

            console.log(err);

        }

    };

    const statusBadge = (status) => {

        switch (status) {

            case "Scheduled":
                return "bg-warning";

            case "Completed":
                return "bg-success";

            case "Cancelled":
                return "bg-danger";

            case "Rescheduled":
                return "bg-info";

            default:
                return "bg-secondary";

        }

    };

    const resultBadge = (result) => {

        switch (result) {

            case "Selected":
                return "bg-success";

            case "Rejected":
                return "bg-danger";

            case "Pending":
                return "bg-warning";

            default:
                return "bg-secondary";

        }

    };

    const filteredInterviews = interviews.filter((interview) => {

        const keyword = search.toLowerCase();

        return (

            (interview.student_name || "")
                .toLowerCase()
                .includes(keyword)

            ||

            (interview.company_name || "")
                .toLowerCase()
                .includes(keyword)

            ||

            (interview.job_title || "")
                .toLowerCase()
                .includes(keyword)

        );

    });

    return (

        <div className="container-fluid">

            {/* ================= HEADER ================= */}

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="fw-bold">

                        Interview Management

                    </h2>

                    <p className="text-muted mb-0">

                        Schedule and manage interviews.

                    </p>

                </div>

                <Link
                    to="/admin/interviews/create"
                    className="btn btn-primary"
                >

                    + Schedule Interview

                </Link>

            </div>

            {/* ================= SEARCH ================= */}

            <div className="card shadow border-0 rounded-4 mb-4">

                <div className="card-body">

                    <div className="row align-items-center">

                        <div className="col-md-8">

                            <div className="input-group">

                                <span className="input-group-text">

                                    <FaSearch />

                                </span>

                                <input

                                    type="text"

                                    className="form-control"

                                    placeholder="Search Student, Company or Job..."

                                    value={search}

                                    onChange={(e)=>setSearch(e.target.value)}

                                />

                            </div>

                        </div>

                        <div className="col-md-4 text-end">

                            <span className="fw-semibold">

                                Total Interviews :

                                <span className="text-primary ms-2">

                                    {filteredInterviews.length}

                                </span>

                            </span>

                        </div>

                    </div>

                </div>

            </div>

            {/* ================= INTERVIEW CARDS ================= */}

            <div className="row">
                {

    filteredInterviews.length > 0 ?

    filteredInterviews.map((interview) => (

        <div

            className="col-xl-6 mb-4"

            key={interview.id}

        >

            <div className="card shadow border-0 rounded-4 h-100 interview-card">

                <div className="card-body">

                    {/* ================= HEADER ================= */}

                    <div className="d-flex justify-content-between">

                        <div className="d-flex">

                            <img

                                src={`https://ui-avatars.com/api/?name=${interview.student_name}&background=2563eb&color=fff&size=128`}

                                alt="student"

                                className="rounded-circle me-3"

                                style={{

                                    width:"70px",

                                    height:"70px"

                                }}

                            />

                            <div>

                                <h5 className="fw-bold mb-1">

                                    {interview.student_name}

                                </h5>

                                <small className="text-muted">

                                    Candidate

                                </small>

                            </div>

                        </div>

                        <span className={`badge ${statusBadge(interview.status)}`}>

                            {interview.status}

                        </span>

                    </div>

                    <hr />

                    {/* ================= DETAILS ================= */}

                    <div className="row">

                        <div className="col-md-6 mb-3">

                            <small className="text-muted">

                                Company

                            </small>

                            <h6>

                                <FaBuilding className="me-2 text-primary"/>

                                {interview.company_name}

                            </h6>

                        </div>

                        <div className="col-md-6 mb-3">

                            <small className="text-muted">

                                Job Position

                            </small>

                            <h6>

                                {interview.job_title}

                            </h6>

                        </div>

                        <div className="col-md-6 mb-3">

                            <small className="text-muted">

                                Interview Date

                            </small>

                            <h6>

                                <FaCalendarAlt className="me-2 text-success"/>

                                {interview.interview_date}

                            </h6>

                        </div>

                        <div className="col-md-6 mb-3">

                            <small className="text-muted">

                                Interview Time

                            </small>

                            <h6>

                                <FaClock className="me-2 text-warning"/>

                                {interview.interview_time}

                            </h6>

                        </div>

                        <div className="col-md-6 mb-3">

                            <small className="text-muted">

                                Mode

                            </small>

                            <h6>

                                <FaVideo className="me-2 text-info"/>

                                {interview.interview_mode}

                            </h6>

                        </div>

                        <div className="col-md-6 mb-3">

                            <small className="text-muted">

                                Result

                            </small>

                            <br />

                            <span className={`badge ${resultBadge(interview.result)}`}>

                                {interview.result}

                            </span>

                        </div>

                    </div>

                    <hr />

                    {/* ================= ACTIONS ================= */}

                    <div className="d-flex justify-content-end gap-2">

                        <Link

                            to={`/admin/interviews/view/${interview.id}`}

                            className="btn btn-primary"

                        >

                            View

                        </Link>

                        <Link

                            to={`/admin/interviews/edit/${interview.id}`}

                            className="btn btn-warning"

                        >

                            Edit

                        </Link>

                        <button

                            className="btn btn-danger"

                            onClick={() => handleDelete(interview.id)}

                        >

                            Delete

                        </button>

                    </div>

                </div>

            </div>

        </div>

    ))

    :
                <div className="col-12">

                <div className="card shadow border-0 rounded-4">

                    <div className="card-body text-center py-5">

                        <FaCalendarAlt
                            size={60}
                            className="text-secondary mb-3"
                        />

                        <h3>

                            No Interviews Found

                        </h3>

                        <p className="text-muted">

                            There are no interviews available.

                        </p>

                    </div>

                </div>

            </div>

}

            </div>

        </div>

    );

}

export default Interviews;