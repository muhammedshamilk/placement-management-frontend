import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getJob } from "../../../services/jobService";

function JobDetails() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [job, setJob] = useState(null);

    useEffect(() => {

        loadJob();

    }, []);

    const loadJob = async () => {

        try {

            const data = await getJob(id);

            setJob(data);

        }

        catch (error) {

            console.log(error);

        }

    };

    if (!job) {

        return (

            <div className="text-center mt-5">

                <h4>Loading...</h4>

            </div>

        );

    }

    return (

        <div className="container-fluid">

            <button
                className="btn btn-outline-secondary mb-4"
                onClick={() => navigate(-1)}
            >
                ← Back
            </button>

            <div className="card shadow border-0 rounded-4">

                <div className="card-body p-5">

                    <div className="d-flex justify-content-between">

                        <div>

                            <h2 className="fw-bold">

                                {job.title}

                            </h2>

                            <h5 className="text-secondary">

                                {job.company_name}

                            </h5>

                        </div>

                        <span
                            className={`badge ${
                                job.status === "published"
                                    ? "bg-success"
                                    : "bg-secondary"
                            } fs-6 h-100`}
                        >

                            {job.status}

                        </span>

                    </div>

                    <hr className="my-4" />

                    <div className="row">

                        <div className="col-md-6 mb-4">

                            <strong>📍 Location</strong>

                            <p>{job.location}</p>

                        </div>

                        <div className="col-md-6 mb-4">

                            <strong>💰 Salary</strong>

                            <p>{job.salary_package}</p>

                        </div>

                        <div className="col-md-6 mb-4">

                            <strong>🏢 Job Type</strong>

                            <p>

                                {job.job_type.replace("_", " ")}

                            </p>

                        </div>

                        <div className="col-md-6 mb-4">

                            <strong>👥 Vacancies</strong>

                            <p>{job.vacancies}</p>

                        </div>

                        <div className="col-md-6 mb-4">

                            <strong>🎓 Minimum CGPA</strong>

                            <p>{job.minimum_cgpa}</p>

                        </div>

                        <div className="col-md-6 mb-4">

                            <strong>📅 Deadline</strong>

                            <p>

                                {new Date(
                                    job.application_deadline
                                ).toLocaleDateString("en-GB")}

                            </p>

                        </div>

                        <div className="col-md-6 mb-4">

                            <strong>📄 Applications</strong>

                            <p>

                                {job.applications_count}

                            </p>

                        </div>

                    </div>

                    <hr />

                    <h4 className="fw-bold mb-3">

                        Description

                    </h4>

                    <p>

                        {job.description}

                    </p>

                    <hr />

                    <h4 className="fw-bold mb-3">

                        Requirements

                    </h4>

                    <p>

                        {job.requirements}

                    </p>

                    <hr />

                    <h4 className="fw-bold mb-3">

                        Skills Required

                    </h4>

                    <div>

                        {job.skills_required
                            .split(",")
                            .map((skill, index) => (

                                <span
                                    key={index}
                                    className="badge bg-dark me-2 mb-2 p-2"
                                >

                                    {skill.trim()}

                                </span>

                            ))}

                    </div>

                    <div className="text-end mt-5">

                        <button
                            className="btn btn-warning me-2"
                            onClick={() =>
                                navigate(
                                    `/recruiter/jobs/edit/${job.id}`
                                )
                            }
                        >
                            Edit Job
                        </button>

                        <button
                            className="btn btn-primary"
                            onClick={() =>
                                navigate(
                                    `/recruiter/jobs/${job.id}/applications`
                                )
                            }
                        >
                            View Applicants
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default JobDetails;