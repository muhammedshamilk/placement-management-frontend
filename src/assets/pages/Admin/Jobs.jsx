import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    FaSearch,
    FaBuilding,
    FaBriefcase,
    FaMapMarkerAlt,
    FaMoneyBillWave,
    FaCalendarAlt,
} from "react-icons/fa";

import {
    getJobs,
    deleteJob,
} from "../../../services/jobService";

function Jobs() {

    const [jobs, setJobs] = useState([]);

    const [search, setSearch] = useState("");

    useEffect(() => {

        loadJobs();

    }, []);

    const loadJobs = async () => {

        try {

            const data = await getJobs();

            setJobs(data);

        }

        catch (err) {

            console.log(err);

        }

    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this job?"))
            return;

        try {

            await deleteJob(id);

            loadJobs();

        }

        catch (err) {

            console.log(err);

        }

    };

    const filteredJobs = jobs.filter((job) => {

        const keyword = search.toLowerCase();

        return (

            (job.title || "")
                .toLowerCase()
                .includes(keyword)

            ||

            (job.company_name || job.company || "")
                .toLowerCase()
                .includes(keyword)

            ||

            (job.location || "")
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

                        Job Management

                    </h2>

                    <p className="text-muted mb-0">

                        Manage all job postings.

                    </p>

                </div>

                <Link

                    to="/admin/jobs/create"

                    className="btn btn-primary"

                >

                    + Create Job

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

                                    placeholder="Search Job, Company or Location..."

                                    value={search}

                                    onChange={(e)=>setSearch(e.target.value)}

                                />

                            </div>

                        </div>

                        <div className="col-md-4 text-end">

                            <span className="fw-semibold">

                                Total Jobs :

                                <span className="text-primary ms-2">

                                    {filteredJobs.length}

                                </span>

                            </span>

                        </div>

                    </div>

                </div>

            </div>

            {/* ================= JOB CARDS ================= */}

            <div className="row">
                {

filteredJobs.length > 0 ?

filteredJobs.map((job) => (

<div
    className="col-xl-6 mb-4"
    key={job.id}
>

<div className="card shadow border-0 rounded-4 h-100 job-card">

<div className="card-body">

{/* ================= HEADER ================= */}

<div className="d-flex justify-content-between align-items-start">

<div className="d-flex">

<img

src={`https://ui-avatars.com/api/?name=${job.company_name || job.company}&background=2563eb&color=fff&size=128`}

alt="company"

className="rounded-circle me-3"

style={{

width:"70px",

height:"70px"

}}

/>

<div>

<h5 className="fw-bold mb-1">

{job.title}

</h5>

<small className="text-muted">

{job.company_name || job.company}

</small>

</div>

</div>

<span className={`badge ${job.status === "Open" ? "bg-success" : "bg-danger"}`}>

{job.status}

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

{job.company_name || job.company}

</h6>

</div>

<div className="col-md-6 mb-3">

<small className="text-muted">

Location

</small>

<h6>

<FaMapMarkerAlt className="me-2 text-danger"/>

{job.location}

</h6>

</div>

<div className="col-md-6 mb-3">

<small className="text-muted">

Salary Package

</small>

<h6>

<FaMoneyBillWave className="me-2 text-success"/>

{job.salary_package}

</h6>

</div>

<div className="col-md-6 mb-3">

<small className="text-muted">

Job Type

</small>

<h6>

<FaBriefcase className="me-2 text-warning"/>

{job.job_type}

</h6>

</div>

<div className="col-md-12 mb-3">

<small className="text-muted">

Application Deadline

</small>

<h6>

<FaCalendarAlt className="me-2 text-info"/>

{job.application_deadline}

</h6>

</div>

</div>

<hr />

{/* ================= ACTIONS ================= */}

<div className="d-flex justify-content-end gap-2">

<Link

to={`/admin/jobs/edit/${job.id}`}

className="btn btn-warning"

>

Edit

</Link>

<button

className="btn btn-danger"

onClick={() => handleDelete(job.id)}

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

                        <FaBriefcase
                            size={60}
                            className="text-secondary mb-3"
                        />

                        <h3>

                            No Jobs Found

                        </h3>

                        <p className="text-muted">

                            No jobs match your search.

                        </p>

                    </div>

                </div>

            </div>

}

            </div>

        </div>

    );

}

export default Jobs;