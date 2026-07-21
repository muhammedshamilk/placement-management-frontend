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

            console.log(data);

            setInterview(data);

        }

        catch (error) {

            console.log(error);

        }

    };

    if (!interview) {

        return (

            <div className="container-fluid">

                <h5>Loading...</h5>

            </div>

        );

    }

    const statusClass = {

        scheduled: "bg-warning text-dark",
        completed: "bg-success",
        cancelled: "bg-danger",

    };

    const resultClass = {

        pending: "bg-warning text-dark",
        selected: "bg-success",
        rejected: "bg-danger",

    };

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

                <div className="card-body p-4">

                    <div className="row">

                        <div className="col-md-6">

                            <h5 className="fw-bold mb-3">

                                Student & Job

                            </h5>

                            <p>

                                <strong>Student :</strong>{" "}

                                {interview.student_name}

                            </p>

                            <p>

                                <strong>Email :</strong>{" "}

                                {interview.student_email}

                            </p>

                            <p>

                                <strong>Company :</strong>{" "}

                                {interview.company_name}

                            </p>

                            <p>

                                <strong>Job :</strong>{" "}

                                {interview.job_title}

                            </p>

                        </div>

                        <div className="col-md-6">

                            <h5 className="fw-bold mb-3">

                                Interview

                            </h5>

                            <p>

                                <strong>Date :</strong>{" "}

                                {interview.interview_date}

                            </p>

                            <p>

                                <strong>Time :</strong>{" "}

                                {interview.interview_time}

                            </p>

                            <p>

                                <strong>Mode :</strong>{" "}

                                {interview.interview_mode}

                            </p>

                            <p>

                                <strong>Location :</strong>{" "}

                                {interview.interview_location}

                            </p>

                            <p>

                                <strong>Interviewer :</strong>{" "}

                                {interview.interviewer_name}

                            </p>

                            <p>

                                <strong>Status :</strong>{" "}

                                <span
                                    className={`badge ${statusClass[interview.status]}`}
                                >

                                    {interview.status.toUpperCase()}

                                </span>

                            </p>

                            <p>

                                <strong>Result :</strong>{" "}

                                <span
                                    className={`badge ${resultClass[interview.result]}`}
                                >

                                    {interview.result.toUpperCase()}

                                </span>

                            </p>

                        </div>

                    </div>

                    <hr />

                    <h5 className="fw-bold">

                        Notes

                    </h5>

                    <div className="border rounded p-3 bg-light mb-4">

                        {interview.notes || "No Notes"}

                    </div>

                    <h5 className="fw-bold">

                        Feedback

                    </h5>

                    <div className="border rounded p-3 bg-light">

                        {interview.feedback || "No Feedback Yet"}

                    </div>

                    <hr />

                    <div className="d-flex gap-2">

                        <button
                            className="btn btn-outline-dark"
                            onClick={() =>
                                navigate(
                                    `/officer/students/${interview.student}`
                                )
                            }
                        >

                            Student Profile

                        </button>

                        <button
                            className="btn btn-dark"
                            onClick={() =>
                                navigate(
                                    `/officer/jobs/${interview.job}`
                                )
                            }
                        >

                            Job Details

                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default InterviewDetails;