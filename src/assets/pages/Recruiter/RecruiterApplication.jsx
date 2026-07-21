import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    getJobApplications,
    updateApplicationStatus,
} from "../../../services/applicationService";

function RecruiterApplications() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);

    useEffect(() => {
        loadApplications();
    }, [id]);

    const loadApplications = async () => {

    try {

        const data = await getJobApplications(id);

        console.log("Applications:", data);

        setApplications(data);

    } catch (error) {

        console.log(error);

    }

};
    const changeStatus = async (applicationId, status) => {

        try {

            await updateApplicationStatus(applicationId, status);

            loadApplications();

        } catch (error) {

            console.log(error.response?.data);

            alert("Failed to update application.");

        }

    };

    return (

        <div className="container-fluid">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2 className="fw-bold">
                    Job Applications
                </h2>

                <button
                    className="btn btn-outline-secondary"
                    onClick={() => navigate(-1)}
                >
                    Back
                </button>

            </div>

            {applications.length === 0 ? (

                <div className="card shadow border-0 rounded-4">

                    <div className="card-body text-center p-5">

                        <h5>No Applications Yet</h5>

                    </div>

                </div>

            ) : (

                applications.map((application) => (

                    <div
                        className="card shadow border-0 rounded-4 mb-4"
                        key={application.id}
                    >

                        <div className="card-body">

                            <div className="d-flex justify-content-between align-items-start">

                                <div>

                                    <h4 className="fw-bold">
                                        {application.student_name}
                                    </h4>

                                    <p className="text-muted mb-1">
                                        Applied for <strong>{application.job_title}</strong>
                                    </p>

                                    <small className="text-secondary">
                                        Applied on{" "}
                                        {new Date(
                                            application.applied_at
                                        ).toLocaleDateString("en-GB")}
                                    </small>

                                </div>

                                <span
                                    className={`badge fs-6
                                        ${
                                            application.status === "applied"
                                                ? "bg-primary"
                                            : application.status === "under_review"
                                                ? "bg-warning text-dark"
                                            : application.status === "shortlisted"
                                                ? "bg-success"
                                            : application.status === "selected"
                                                ? "bg-info text-dark"
                                            : application.status === "interview_scheduled"
                                                ? "bg-dark"
                                            : "bg-danger"
                                        }
                                    `}
                                >
                                    {(application.status || "unknown")
    .replace("_", " ")
    .toUpperCase()}
                                </span>

                            </div>

                            <hr />

                            <div className="d-flex flex-wrap gap-2">

    {/* View Student Profile */}

    <button
        className="btn btn-outline-dark"
        onClick={() =>
            navigate(
                `/recruiter/student/${application.student}`
            )
        }
    >
        View Profile
    </button>

    {/* Resume */}

    {application.profile_resume && (

        <a
            href={application.profile_resume}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline-secondary"
        >
            Resume
        </a>

    )}

    {/* Applied */}

    {application.status === "applied" && (

        <button
            className="btn btn-warning"
            onClick={() =>
                changeStatus(
                    application.id,
                    "under_review"
                )
            }
        >
            Under Review
        </button>

    )}

    {/* Under Review */}

    {application.status === "under_review" && (

        <>

            <button
                className="btn btn-success"
                onClick={() =>
                    changeStatus(
                        application.id,
                        "shortlisted"
                    )
                }
            >
                Shortlist
            </button>

            <button
                className="btn btn-danger"
                onClick={() =>
                    changeStatus(
                        application.id,
                        "rejected"
                    )
                }
            >
                Reject
            </button>

        </>

    )}

    {/* Shortlisted */}

    {application.status === "shortlisted" && (

        <button
            className="btn btn-dark"
            onClick={() =>
                navigate(
                    `/recruiter/interviews/create/${application.id}`
                )
            }
        >
            Schedule Interview
        </button>

    )}

    {/* Interview Scheduled */}

    {application.status === "interview_scheduled" && (

        <button
            className="btn btn-secondary"
            onClick={() =>
                navigate(
                    `/recruiter/interviews/result/${application.interview}`
                )
            }
        >
            Update Interview Result
        </button>

    )}

    {/* Selected */}

    {application.status === "selected" && (

        <button
            className="btn btn-primary"
            onClick={() =>
                navigate(
                    `/recruiter/offers/create/${application.id}`
                )
            }
        >
            Upload Offer Letter
        </button>

    )}

</div>

                        </div>

                    </div>

                ))

            )}

        </div>

    );

}

export default RecruiterApplications;