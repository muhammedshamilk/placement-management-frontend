import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    FaSearch,
    FaUserGraduate,
    FaBuilding,
    FaBriefcase,
    FaCalendarAlt,
    FaClock,
    FaVideo,
} from "react-icons/fa";

import { getInterviews } from "../../../services/interviewService";

function Interviews() {

    const navigate = useNavigate();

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

        catch (error) {

            console.log(error);

        }

    };

    const getStatusBadge = (status) => {

        switch (status) {

            case "scheduled":
                return "bg-warning text-dark";

            case "completed":
                return "bg-success";

            case "cancelled":
                return "bg-danger";

            default:
                return "bg-secondary";

        }

    };

    const getResultBadge = (result) => {

        switch (result) {

            case "selected":
                return "bg-success";

            case "rejected":
                return "bg-danger";

            case "pending":
                return "bg-warning text-dark";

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

            {/* Header */}

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="fw-bold">

                        Interviews

                    </h2>

                    <p className="text-muted mb-0">

                        View all scheduled interviews.

                    </p>

                </div>

            </div>

            {/* Search */}

            <div className="card shadow border-0 rounded-4 mb-4">

                <div className="card-body">

                    <div className="row align-items-center">

                        <div className="col-lg-8">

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

                        <div className="col-lg-4 text-end">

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

            {/* Interview Cards */}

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

<div className="d-flex justify-content-between align-items-start">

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

Interview Candidate

</small>

</div>

</div>

<span
className={`badge ${getStatusBadge(interview.status)}`}
>

{interview.status.replaceAll("_"," ")}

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

<FaBriefcase className="me-2 text-warning"/>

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

<FaClock className="me-2 text-danger"/>

{interview.interview_time}

</h6>

</div>

<div className="col-md-6 mb-3">

<small className="text-muted">

Interview Mode

</small>

<h6 className="text-capitalize">

<FaVideo className="me-2 text-info"/>

{interview.interview_mode}

</h6>

</div>

<div className="col-md-6 mb-3">

<small className="text-muted">

Interview Result

</small>

<br />

<span
className={`badge ${getResultBadge(interview.result)}`}
>

{interview.result}

</span>

</div>

</div>

<hr />

{/* ================= ACTION BUTTONS ================= */}

<div className="d-flex justify-content-end gap-2">

<button

className="btn btn-outline-dark"

onClick={()=>

navigate(`/officer/students/${interview.student}`)

}

>

Student

</button>

<button

className="btn btn-dark"

onClick={()=>

navigate(`/officer/jobs/${interview.job}`)

}

>

Job

</button>

<button

className="btn btn-primary"

onClick={()=>

navigate(`/officer/interviews/${interview.id}`)

}

>

View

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

                        <FaUserGraduate
                            size={60}
                            className="text-secondary mb-3"
                        />

                        <h3 className="fw-bold">

                            No Interviews Found

                        </h3>

                        <p className="text-muted">

                            No interviews match your search.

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