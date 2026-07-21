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

            <div className="text-center mt-5">

                <div className="spinner-border text-dark"></div>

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
                    className="btn btn-outline-dark"
                    onClick={() => navigate(-1)}
                >

                    Back

                </button>

            </div>

            <div className="card shadow border-0 rounded-4">

                <div className="card-body p-4">

                    <div className="row">

                        <div className="col-md-6 mb-3">

                            <strong>Company</strong>

                            <p>{interview.company_name}</p>

                        </div>

                        <div className="col-md-6 mb-3">

                            <strong>Job Position</strong>

                            <p>{interview.job_title}</p>

                        </div>

                        <div className="col-md-6 mb-3">

                            <strong>Interview Date</strong>

                            <p>{interview.interview_date}</p>

                        </div>

                        <div className="col-md-6 mb-3">

                            <strong>Interview Time</strong>

                            <p>{interview.interview_time}</p>

                        </div>

                        <div className="col-md-6 mb-3">

                            <strong>Interview Mode</strong>

                            <p className="text-capitalize">

                                {interview.interview_mode}

                            </p>

                        </div>

                        <div className="col-md-6 mb-3">

                            <strong>Location / Meeting Link</strong>

                            <p>

                                {interview.interview_location}

                            </p>

                        </div>

                        <div className="col-md-6 mb-3">

                            <strong>Interviewer</strong>

                            <p>

                                {interview.interviewer_name}

                            </p>

                        </div>

                        <div className="col-md-6 mb-3">

                            <strong>Status</strong>

                            <p>

                                <span className="badge bg-dark">

                                    {interview.status}

                                </span>

                            </p>

                        </div>

                        <div className="col-md-6 mb-3">

                            <strong>Result</strong>

                            <p>

                                <span className={`badge ${
                                    interview.result === "selected"
                                        ? "bg-success"
                                        : interview.result === "rejected"
                                        ? "bg-danger"
                                        : "bg-warning text-dark"
                                }`}>

                                    {interview.result}

                                </span>

                            </p>

                        </div>

                    </div>

                    <hr />

                    <h5 className="fw-bold">

                        Notes

                    </h5>

                    <p>

                        {interview.notes || "No notes available."}

                    </p>

                    <hr />

                    <h5 className="fw-bold">

                        Feedback

                    </h5>

                    <p>

                        {interview.feedback || "Feedback will be available after the interview."}

                    </p>

                </div>

            </div>

        </div>

    );

}

export default InterviewDetails;