import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getJobs } from "../../../services/jobService";

function Jobs() {

    const navigate = useNavigate();
    const [selectedCompany, setSelectedCompany] = useState(null);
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

        catch (error) {

            console.log(error);

        }

    };

    const filteredJobs = jobs.filter((job) =>

        job.title.toLowerCase().includes(search.toLowerCase()) ||

        job.company_name.toLowerCase().includes(search.toLowerCase()) ||

        job.location.toLowerCase().includes(search.toLowerCase())

    );

    const isSearching = search.trim() !== "";

    const groupedJobs = jobs.reduce((groups, job) => {

        if (!groups[job.company_name]) {

            groups[job.company_name] = [];

        }

        groups[job.company_name].push(job);

        return groups;

    }, {});


return (
    <div className="container-fluid py-4">

        {/* Header */}

        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">

            <div>

                <h2 className="fw-bold">
                    Available Jobs
                </h2>

                <p className="text-muted">
                    Browse placement opportunities by company.
                </p>

            </div>

            <input
                type="text"
                className="form-control"
                style={{ maxWidth: "350px" }}
                placeholder="Search by Job, Company or Location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

        </div>

        {/* SEARCH RESULT */}

        {isSearching ? (

            filteredJobs.length === 0 ? (

                <div className="text-center py-5">

                    <h4>No Jobs Found</h4>

                </div>

            ) : (

                <div className="row">

                    {filteredJobs.map((job) => (

                        <div
                            className="col-lg-6 col-xl-4 mb-4"
                            key={job.id}
                        >

                            <div className="card shadow-sm border-0 rounded-4 h-100">

                                <div className="card-body">

                                    <div className="d-flex align-items-center mb-3">

                                        <img
                                            src={`https://ui-avatars.com/api/?name=${job.company_name}&background=111827&color=fff`}
                                            alt=""
                                            className="rounded-circle me-3"
                                            width="60"
                                            height="60"
                                        />

                                        <div>

                                            <h5 className="fw-bold mb-1">
                                                {job.title}
                                            </h5>

                                            <div className="text-muted">
                                                {job.company_name}
                                            </div>

                                        </div>

                                    </div>

                                    <p className="mb-2">
                                        📍 {job.location}
                                    </p>

                                    <p className="mb-2">
                                        💰 {job.salary_package}
                                    </p>

                                    <p className="mb-2">
                                        🏢 {job.job_type.replace("_", " ")}
                                    </p>

                                    <p className="mb-3">
                                        👥 {job.vacancies} Vacancies
                                    </p>

                                    <button
                                        className="btn btn-dark w-100"
                                        onClick={() =>
                                            navigate(`/student/jobs/${job.id}`)
                                        }
                                    >
                                        View Details
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )

        ) : (

            Object.keys(groupedJobs).length === 0 ? (

                <div className="text-center py-5">

                    <h4>No Jobs Available</h4>

                </div>

            ) : (

                <>

                    <div className="row">

                        {Object.entries(groupedJobs).map(([company, companyJobs]) => (

                            <div
                                className="col-lg-4 col-md-6 mb-4"
                                key={company}
                            >

                                <div className="card shadow border-0 rounded-4 h-100">

                                    <div className="card-body text-center">

                                        <img
                                            src={`https://ui-avatars.com/api/?name=${company}&background=0d6efd&color=fff&size=128`}
                                            className="rounded-circle mb-3"
                                            width="70"
                                            height="70"
                                            alt=""
                                        />

                                        <h5 className="fw-bold">

                                            {company}

                                        </h5>

                                        <p className="text-muted">

                                            {companyJobs.length} Open Position
                                            {companyJobs.length > 1 ? "s" : ""}

                                        </p>

                                        <button
                                            className="btn btn-primary rounded-pill px-4"
                                            onClick={() =>
                                                setSelectedCompany(
                                                    selectedCompany === company
                                                        ? null
                                                        : company
                                                )
                                            }
                                        >
                                            {selectedCompany === company
                                                ? "Hide Jobs"
                                                : "View Jobs"}
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>
                                        {/* Selected Company Jobs */}

                    {selectedCompany && (

                        <div className="mt-5">

                            <div className="d-flex justify-content-between align-items-center mb-4">

                                <div>

                                    <h3 className="fw-bold">

                                        {selectedCompany}

                                    </h3>

                                    <p className="text-muted mb-0">

                                        Available Positions

                                    </p>

                                </div>

                                <button
                                    className="btn btn-outline-secondary"
                                    onClick={() => setSelectedCompany(null)}
                                >
                                    Close
                                </button>

                            </div>

                            <div className="row">

                                {groupedJobs[selectedCompany].map((job) => (

                                    <div
                                        className="col-lg-6 mb-4"
                                        key={job.id}
                                    >

                                        <div className="card shadow-sm border-0 rounded-4 h-100">

                                            <div className="card-body">

                                                <div className="d-flex justify-content-between align-items-start">

                                                    <div>

                                                        <h5 className="fw-bold">

                                                            {job.title}

                                                        </h5>

                                                        <div className="text-muted">

                                                            📍 {job.location}

                                                        </div>

                                                    </div>

                                                    <span className="badge bg-success">

                                                        Open

                                                    </span>

                                                </div>

                                                <hr />

                                                <div className="row">

                                                    <div className="col-6 mb-3">

                                                        <strong>Salary</strong>

                                                        <p className="mb-0">

                                                            {job.salary_package}

                                                        </p>

                                                    </div>

                                                    <div className="col-6 mb-3">

                                                        <strong>Job Type</strong>

                                                        <p className="mb-0">

                                                            {job.job_type.replace("_", " ")}

                                                        </p>

                                                    </div>

                                                    <div className="col-6 mb-3">

                                                        <strong>Vacancies</strong>

                                                        <p className="mb-0">

                                                            {job.vacancies}

                                                        </p>

                                                    </div>

                                                    <div className="col-6 mb-3">

                                                        <strong>Minimum CGPA</strong>

                                                        <p className="mb-0">

                                                            {job.minimum_cgpa}

                                                        </p>

                                                    </div>

                                                    <div className="col-12">

                                                        <strong>Application Deadline</strong>

                                                        <p className="mb-0">

                                                            {new Date(
                                                                job.application_deadline
                                                            ).toLocaleDateString("en-GB")}

                                                        </p>

                                                    </div>

                                                </div>

                                                <div className="mt-3">

                                                    <strong className="d-block mb-2">

                                                        Skills Required

                                                    </strong>

                                                    {job.skills_required
                                                        .split(",")
                                                        .map((skill, index) => (

                                                            <span
                                                                key={index}
                                                                className="badge bg-primary me-2 mb-2"
                                                            >

                                                                {skill.trim()}

                                                            </span>

                                                        ))}

                                                </div>

                                                <div className="mt-4">

                                                    <button
                                                        className="btn btn-dark w-100"
                                                        onClick={() =>
                                                            navigate(
                                                                `/student/jobs/${job.id}`
                                                            )
                                                        }
                                                    >
                                                        View Details
                                                    </button>

                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                ))}

                            </div>

                        </div>

                    )}

                </>

            )

        )}

    </div>
);
}

export default Jobs;