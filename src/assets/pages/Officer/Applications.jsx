import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    FaSearch,
    FaUserGraduate,
    FaBuilding,
    FaBriefcase,
    FaCalendarAlt,
} from "react-icons/fa";

import { getApplications } from "../../../services/applicationService";

function Applications() {

    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);

    const [search, setSearch] = useState("");

    useEffect(() => {

        loadApplications();

    }, []);

    const loadApplications = async () => {

        try {

            const data = await getApplications();

            setApplications(data);

        }

        catch (error) {

            console.log(error);

        }

    };

    const filteredApplications = applications.filter((application) => {

        const keyword = search.toLowerCase();

        return (

            (application.student_name || "")
                .toLowerCase()
                .includes(keyword)

            ||

            (application.company_name || "")
                .toLowerCase()
                .includes(keyword)

            ||

            (application.job_title || "")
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

                        Applications

                    </h2>

                    <p className="text-muted mb-0">

                        Review all student applications.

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

                                Total Applications :

                                <span className="text-primary ms-2">

                                    {filteredApplications.length}

                                </span>

                            </span>

                        </div>

                    </div>

                </div>

            </div>

            {/* Cards */}

            <div className="row">
                {

filteredApplications.length > 0 ?

filteredApplications.map((application) => (

<div

    className="col-xl-6 mb-4"

    key={application.id}

>

<div className="card shadow border-0 rounded-4 h-100 application-card">

<div className="card-body">

{/* ================= HEADER ================= */}

<div className="d-flex justify-content-between align-items-start">

<div className="d-flex">

<img

src={`https://ui-avatars.com/api/?name=${application.student_name}&background=2563eb&color=fff&size=128`}

alt="student"

className="rounded-circle me-3"

style={{

width:"70px",

height:"70px"

}}

/>

<div>

<h5 className="fw-bold mb-1">

{application.student_name}

</h5>

<small className="text-muted">

Student Application

</small>

</div>

</div>

<span

className={`badge ${
application.status === "Selected"

? "bg-success"

: application.status === "Rejected"

? "bg-danger"

: application.status === "Interview"

? "bg-secondary"

: application.status === "Shortlisted"

? "bg-primary"

: application.status === "Under Review"

? "bg-info"

: "bg-warning text-dark"

}`}

>

{application.status}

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

{application.company_name}

</h6>

</div>

<div className="col-md-6 mb-3">

<small className="text-muted">

Job Title

</small>

<h6>

<FaBriefcase className="me-2 text-warning"/>

{application.job_title}

</h6>

</div>

<div className="col-md-12 mb-3">

<small className="text-muted">

Applied Date

</small>

<h6>

<FaCalendarAlt className="me-2 text-success"/>

{new Date(application.applied_at).toLocaleDateString("en-GB")}

</h6>

</div>

</div>

<hr />

{/* ================= ACTIONS ================= */}

<div className="d-flex justify-content-end gap-2">

<button

className="btn btn-outline-dark"

onClick={() =>

navigate(`/officer/students/${application.student}`)

}

>

Student

</button>

<button

className="btn btn-dark"

onClick={() =>

navigate(`/officer/jobs/${application.job}`)

}

>

Job

</button>

<button

className="btn btn-primary"

onClick={() =>

navigate(`/officer/applications/${application.id}`)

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

                            No Applications Found

                        </h3>

                        <p className="text-muted">

                            No applications match your search.

                        </p>

                    </div>

                </div>

            </div>

}

            </div>

        </div>

    );

}

export default Applications;