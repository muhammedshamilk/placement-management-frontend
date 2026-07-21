import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    getJobs,
    deleteJob,
} from "../../../services/jobService";

function Jobs() {

    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadJobs();
    }, []);

    const loadJobs = async () => {

        try {

            const data = await getJobs();

            setJobs(data);

        } catch (error) {

            console.log(error);

        }

    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this job?")) return;

        try {

            await deleteJob(id);

            loadJobs();

        } catch (error) {

            console.log(error);

        }

    };

    const filteredJobs = jobs.filter((job) =>
        job.title.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="container-fluid">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="fw-bold">

                        My Jobs

                    </h2>

                    <p className="text-muted">

                        Manage all your posted jobs.

                    </p>

                </div>

                <button
    className="btn btn-dark"
    onClick={() => navigate("/recruiter/jobs/create")}
>
    + Create Job
</button>

            </div>

            <input
                className="form-control mb-4"
                placeholder="Search Job..."
                value={search}
                onChange={(e) =>
                    setSearch(e.target.value)
                }
            />

            <div className="row">

                {filteredJobs.map((job) => (

                    <div
                        className="col-lg-6 mb-4"
                        key={job.id}
                    >

                        <div className="card shadow border-0 rounded-4 h-100">

                            <div className="card-body">

                                <div className="d-flex justify-content-between">

                                    <h4 className="fw-bold">

                                        {job.title}

                                    </h4>

                                    <span
                                        className={`badge ${
                                            job.status === "published"
                                                ? "bg-success"
                                                : "bg-secondary"
                                        }`}
                                    >

                                        {job.status}

                                    </span>

                                </div>

                                <hr />

                                <p>

                                    📍 <strong>Location:</strong>{" "}

                                    {job.location}

                                </p>

                                <p>

                                    💰 <strong>Salary:</strong>{" "}

                                    {job.salary_package}

                                </p>

                                <p>

                                    👥 <strong>Vacancies:</strong>{" "}

                                    {job.vacancies}

                                </p>

                                <p>

                                    📅 <strong>Deadline:</strong>{" "}

                                    {job.application_deadline}

                                </p>

                                <p>

                                    📄 <strong>Applications:</strong>{" "}

                                    {job.applications_count}

                                </p>

                                <div className="d-flex justify-content-end mt-4">

                                   <button
    className="btn btn-outline-dark me-2"
    onClick={() => navigate(`/recruiter/jobs/${job.id}`)}
>
    View
</button>

                                    <button
    className="btn btn-outline-primary btn-sm"
    onClick={() =>
        navigate(`/recruiter/jobs/edit/${job.id}`)
    }
>
    ✏ Edit
</button>

                                    <button
                                        className="btn btn-danger me-2"
                                        onClick={() =>
                                            handleDelete(job.id)
                                        }
                                    >
                                        Delete
                                    </button>

                                    <button
                                        className="btn btn-primary"
                                        onClick={() =>
                                            navigate(
                                                `/recruiter/jobs/${job.id}/applications`
                                            )
                                        }
                                    >
                                        Applicants
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );

}

export default Jobs;