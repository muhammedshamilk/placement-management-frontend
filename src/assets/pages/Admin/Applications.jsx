import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    FaSearch,
    FaBuilding,
    FaBriefcase,
    FaCalendarAlt,
    FaFilePdf,
    FaUserGraduate,
} from "react-icons/fa";

import {
    getApplications,
    deleteApplication,
} from "../../../services/applicationService";

function Applications() {

    const [applications, setApplications] = useState([]);

    const [search, setSearch] = useState("");

    const [statusFilter, setStatusFilter] = useState("All");

    useEffect(() => {

        loadApplications();

    }, []);

    const loadApplications = async () => {

        try {

            const data = await getApplications();

            setApplications(data);

        }

        catch (err) {

            console.log(err);

        }

    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this application?"))
            return;

        try {

            await deleteApplication(id);

            loadApplications();

        }

        catch (err) {

            console.log(err);

        }

    };

    const statusBadge = (status) => {

        switch (status) {

            case "Pending":
                return "bg-warning";

            case "Under Review":
                return "bg-info";

            case "Shortlisted":
                return "bg-primary";

            case "Interview":
                return "bg-secondary";

            case "Selected":
                return "bg-success";

            case "Rejected":
                return "bg-danger";

            default:
                return "bg-dark";

        }

    };

    const filteredApplications = applications.filter((application) => {

        const keyword = search.toLowerCase();

        const matchesSearch =

            (application.student_name || application.student || "")
                .toLowerCase()
                .includes(keyword)

            ||

            (application.company_name || application.company || "")
                .toLowerCase()
                .includes(keyword)

            ||

            (application.job_title || application.job || "")
                .toLowerCase()
                .includes(keyword);

        const matchesStatus =

            statusFilter === "All"

            ||

            application.status.toLowerCase() ===

            statusFilter.toLowerCase();

        return matchesSearch && matchesStatus;

    });

    return (

        <div className="container-fluid">

            {/* ================= HEADER ================= */}

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="fw-bold">

                        Applications Management

                    </h2>

                    <p className="text-muted mb-0">

                        Manage student job applications.

                    </p>

                </div>

            </div>

            {/* ================= SEARCH ================= */}

            <div className="card shadow border-0 rounded-4 mb-4">

                <div className="card-body">

                    <div className="row align-items-center">

                        <div className="col-lg-5">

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

                        <div className="col-lg-3">

                            <select

                                className="form-select"

                                value={statusFilter}

                                onChange={(e)=>setStatusFilter(e.target.value)}

                            >

                                <option value="All">All Status</option>

                                <option value="Pending">Pending</option>

                                <option value="Under Review">Under Review</option>

                                <option value="Shortlisted">Shortlisted</option>

                                <option value="Interview">Interview</option>

                                <option value="Selected">Selected</option>

                                <option value="Rejected">Rejected</option>

                            </select>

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

            {/* ================= APPLICATION CARDS ================= */}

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

src={`https://ui-avatars.com/api/?name=${application.student_name || application.student}&background=2563eb&color=fff&size=128`}

alt="student"

className="rounded-circle me-3"

style={{

width:"72px",

height:"72px"

}}

/>

<div>

<h5 className="fw-bold mb-1">

{application.student_name || application.student}

</h5>

<small className="text-muted">

Student Applicant

</small>

</div>

</div>
<span className={`badge ${statusBadge(application.status)}`}>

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

<h6 className="mt-1">

<FaBuilding className="me-2 text-primary"/>

{application.company_name || application.company}

</h6>

</div>

<div className="col-md-6 mb-3">

<small className="text-muted">

Job Position

</small>

<h6 className="mt-1">

<FaBriefcase className="me-2 text-warning"/>

{application.job_title || application.job}

</h6>

</div>

<div className="col-md-6 mb-3">

<small className="text-muted">

Applied Date

</small>

<h6 className="mt-1">

<FaCalendarAlt className="me-2 text-success"/>

{application.applied_at}

</h6>

</div>

<div className="col-md-6 mb-3">

<small className="text-muted">

Current Status

</small>

<br />

<span className={`badge ${statusBadge(application.status)}`}>

{application.status}

</span>

</div>

</div>

<hr />

{/* ================= RESUME ================= */}

<div className="resume-section">

<small className="text-muted">

Resume

</small>

<br />

{

application.resume ?

<a

href={application.resume}

target="_blank"

rel="noreferrer"

className="btn btn-success mt-2"

>

<FaFilePdf className="me-2"/>

View Resume

</a>

:

<span className="text-muted">

Resume Not Uploaded

</span>

}

</div>

<hr />

{/* ================= ACTIONS ================= */}

<div className="d-flex justify-content-end gap-2">

<Link

to={`/admin/applications/view/${application.id}`}

className="btn btn-primary"

>

View

</Link>

<Link

to={`/admin/applications/edit/${application.id}`}

className="btn btn-warning"

>

Edit

</Link>

<button

className="btn btn-danger"

onClick={() => handleDelete(application.id)}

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

                        <FaUserGraduate
                            size={60}
                            className="text-secondary mb-3"
                        />

                        <h3>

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