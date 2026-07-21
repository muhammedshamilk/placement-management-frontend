import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getInterview } from "../../../services/interviewService";

function InterviewDetails() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [interview, setInterview] = useState(null);

    useEffect(() => {

        loadInterview();

    }, [id]);

    const loadInterview = async () => {

        try {

            const data = await getInterview(id);

            setInterview(data);

        }

        catch (error) {

            console.log(error);

        }

    };

    if (!interview) {

        return (
            <div className="container-fluid mt-5 text-center">
                <h4>Loading...</h4>
            </div>
        );

    }

    return (

        <div className="container-fluid">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2 className="fw-bold">
                    Interview Details
                </h2>

                <button
                    className="btn btn-outline-secondary"
                    onClick={() => navigate(-1)}
                >
                    Back
                </button>

            </div>

            <div className="card shadow border-0 rounded-4">

                <div className="card-body p-5">

                    <div className="row">

                        <div className="col-md-6">

                            <h5 className="fw-bold mb-3">
                                Candidate Information
                            </h5>

                            <p><strong>Student</strong> : {interview.student_name}</p>

                            <p><strong>Email</strong> : {interview.student_email}</p>

                            <p><strong>Company</strong> : {interview.company_name}</p>

                            <p><strong>Job</strong> : {interview.job_title}</p>

                        </div>

                        <div className="col-md-6">

                            <h5 className="fw-bold mb-3">
                                Interview Information
                            </h5>

                            <p><strong>Date</strong> : {interview.interview_date}</p>

                            <p><strong>Time</strong> : {interview.interview_time}</p>

                            <p><strong>Mode</strong> : {interview.interview_mode}</p>

                            <p><strong>Location</strong> : {interview.interview_location}</p>

                            <p><strong>Interviewer</strong> : {interview.interviewer_name}</p>

                        </div>

                    </div>

                    <hr />

                    <div className="row">

                        <div className="col-md-6">

                            <h5>Status</h5>

                            <span className="badge bg-warning text-dark fs-6">
                                {interview.status}
                            </span>

                        </div>

                        <div className="col-md-6">

                            <h5>Result</h5>

                            <span
                                className={`badge fs-6 ${
                                    interview.result === "selected"
                                        ? "bg-success"
                                        : interview.result === "rejected"
                                        ? "bg-danger"
                                        : "bg-secondary"
                                }`}
                            >
                                {interview.result}
                            </span>

                        </div>

                    </div>

                    <hr />

                    <h5>Notes</h5>

                    <p>
                        {interview.notes || "No notes available."}
                    </p>

                    <hr />

                    <h5>Feedback</h5>

                    <p>
                        {interview.feedback || "No feedback available."}
                    </p>

                    <div className="text-end mt-4">

                        <button
                            className="btn btn-warning me-2"
                            onClick={() =>
                                navigate(`/recruiter/interviews/edit/${interview.id}`)
                            }
                        >
                            Edit Interview
                        </button>

                        <button
                            className="btn btn-success"
                            onClick={() =>
                                navigate(`/recruiter/interviews/result/${interview.id}`)
                            }
                        >
                            Update Result
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default InterviewDetails;