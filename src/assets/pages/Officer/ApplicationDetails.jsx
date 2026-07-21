import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getApplication } from "../../../services/applicationService";

function ApplicationDetails() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [application, setApplication] = useState(null);

    useEffect(() => {

        loadApplication();

    }, [id]);

    const loadApplication = async () => {

        try {

            const data = await getApplication(id);

            console.log(data);

            setApplication(data);

        }

        catch (error) {

            console.log(error);

        }

    };

    if (!application) {

        return (

            <div className="container-fluid">

                <h5>Loading...</h5>

            </div>

        );

    }

    return (

        <div className="container-fluid">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2 className="fw-bold">

                    Application Details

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

                    <div className="row">

                        {/* Student Details */}

                        <div className="col-md-6">

                            <h5 className="fw-bold mb-3">

                                Student Details

                            </h5>

                            <p>

                                <strong>Name :</strong>{" "}

                                {application.student_name}

                            </p>

                            <p>

                                <strong>Email :</strong>{" "}

                                {application.student_email}

                            </p>

                            <p>

                                <strong>Phone :</strong>{" "}

                                {application.phone}

                            </p>

                            <p>

                                <strong>Department :</strong>{" "}

                                {application.department}

                            </p>

                            <p>

                                <strong>Course :</strong>{" "}

                                {application.course}

                            </p>

                            <p>

                                <strong>CGPA :</strong>{" "}

                                {application.cgpa}

                            </p>

                            <p>

                                <strong>Skills :</strong>{" "}

                                {application.skills}

                            </p>

                        </div>

                        {/* Job Details */}

                        <div className="col-md-6">

                            <h5 className="fw-bold mb-3">

                                Job Details

                            </h5>

                            <p>

                                <strong>Company :</strong>{" "}

                                {application.company_name}

                            </p>

                            <p>

                                <strong>Job :</strong>{" "}

                                {application.job_title}

                            </p>

                            <p>

                                <strong>Applied On :</strong>{" "}

                                {new Date(
                                    application.applied_at
                                ).toLocaleDateString("en-GB")}

                            </p>

                            <p>

                                <strong>Status :</strong>{" "}

                                <span
                                    className={`badge
                                        ${
                                            application.status === "applied"
                                                ? "bg-primary"
                                            : application.status === "under_review"
                                                ? "bg-warning text-dark"
                                            : application.status === "shortlisted"
                                                ? "bg-success"
                                            : application.status === "interview_scheduled"
                                                ? "bg-dark"
                                            : application.status === "selected"
                                                ? "bg-info text-dark"
                                            : "bg-danger"
                                        }
                                    `}
                                >

                                    {application.status
                                        .replaceAll("_", " ")
                                        .toUpperCase()}

                                </span>

                            </p>

                        </div>

                    </div>

                    <hr />

                    <div className="mb-4">

                        <h5 className="fw-bold">

                            Cover Letter

                        </h5>

                        <div className="border rounded p-3 bg-light">

                            {application.cover_letter ||

                                "No Cover Letter"}

                        </div>

                    </div>

                    <div className="row">

                        <div className="col-md-6">

                            <h6>

                                Student Profile Resume

                            </h6>

                            {application.profile_resume ? (

                                <a
                                    href={application.profile_resume}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn btn-outline-dark"
                                >

                                    View Resume

                                </a>

                            ) : (

                                <p>No Resume</p>

                            )}

                        </div>

                        <div className="col-md-6">

                            <h6>

                                Uploaded Resume

                            </h6>

                            {application.resume ? (

                                <a
                                    href={application.resume}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn btn-dark"
                                >

                                    Download Resume

                                </a>

                            ) : (

                                <p>No Resume Uploaded</p>

                            )}

                        </div>

                    </div>

                    <hr />

                    <div className="row">

                        <div className="col-md-4">

                            <strong>LinkedIn</strong>

                            <br />

                            {application.linkedin ? (

                                <a
                                    href={application.linkedin}
                                    target="_blank"
                                    rel="noreferrer"
                                >

                                    Open

                                </a>

                            ) : (

                                "-"

                            )}

                        </div>

                        <div className="col-md-4">

                            <strong>GitHub</strong>

                            <br />

                            {application.github ? (

                                <a
                                    href={application.github}
                                    target="_blank"
                                    rel="noreferrer"
                                >

                                    Open

                                </a>

                            ) : (

                                "-"

                            )}

                        </div>

                        <div className="col-md-4">

                            <strong>Portfolio</strong>

                            <br />

                            {application.portfolio ? (

                                <a
                                    href={application.portfolio}
                                    target="_blank"
                                    rel="noreferrer"
                                >

                                    Open

                                </a>

                            ) : (

                                "-"

                            )}

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default ApplicationDetails;