import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getJob } from "../../../services/jobService";

function JobDetails() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [job, setJob] = useState(null);

    useEffect(() => {

        loadJob();

    }, [id]);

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

            <div className="container-fluid">

                Loading...

            </div>

        );

    }

    return (

        <div className="container-fluid">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2 className="fw-bold">

                    Job Details

                </h2>

                <button
                    className="btn btn-outline-secondary"
                    onClick={() => navigate(-1)}
                >
                    Back
                </button>

            </div>

            <div className="card shadow border-0 rounded-4">

                <div className="card-body p-4">

                    <h3 className="fw-bold">

                        {job.title}

                    </h3>

                    <hr />

                    <div className="row">

                        <div className="col-md-6">

                            <p><strong>Company :</strong> {job.company_name}</p>

                            <p><strong>Location :</strong> {job.location}</p>

                            <p><strong>Job Type :</strong> {job.job_type}</p>

                            <p><strong>Salary :</strong> {job.salary_package}</p>

                        </div>

                        <div className="col-md-6">

                            <p><strong>Deadline :</strong> {job.application_deadline}</p>

                            <p><strong>Status :</strong> {job.status}</p>

                            <p><strong>Experience :</strong> {job.experience_required}</p>

                        </div>

                    </div>

                    <hr />

                    <h5>Description</h5>

                    <p>

                        {job.description}

                    </p>

                    <h5>Requirements</h5>

                    <p>

                        {job.requirements}

                    </p>

                    <h5>Skills Required</h5>

                    <p>

                        {job.skills_required}

                    </p>

                    <div className="mt-4">

                        <button
                            className="btn btn-dark"
                            onClick={() =>
                                navigate(`/officer/jobs/${job.id}/applications`)
                            }
                        >
                            View Applications
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default JobDetails;