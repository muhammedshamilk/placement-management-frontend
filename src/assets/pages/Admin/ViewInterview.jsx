import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getInterview } from "../../../services/interviewService";

function ViewInterview() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [interview, setInterview] = useState({

        student_name: "",

        company_name: "",

        job_title: "",

        interview_date: "",

        interview_time: "",

        interview_mode: "",

        location: "",

        interviewer_name: "",

        status: "",

        result: "",

        remarks: "",

    });

    useEffect(() => {

        loadInterview();

    }, []);

    const loadInterview = async () => {

        try {

            const data = await getInterview(id);

            setInterview(data);

        }

        catch (err) {

            console.log(err);

        }

    };

    return (

        <div className="container">

            <div className="card shadow">

                <div className="card-header">

                    <h3>Interview Details</h3>

                </div>

                <div className="card-body">

                    <div className="row">

                        <div className="col-md-6 mb-3">

                            <label className="fw-bold">
                                Student
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                value={interview.student_name || ""}
                                readOnly
                            />

                        </div>

                        <div className="col-md-6 mb-3">

                            <label className="fw-bold">
                                Company
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                value={interview.company_name || ""}
                                readOnly
                            />

                        </div>

                    </div>

                    <div className="row">

                        <div className="col-md-6 mb-3">

                            <label className="fw-bold">
                                Job Title
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                value={interview.job_title || ""}
                                readOnly
                            />

                        </div>

                        <div className="col-md-6 mb-3">

                            <label className="fw-bold">
                                Interview Date
                            </label>

                            <input
                                type="date"
                                className="form-control"
                                value={interview.interview_date || ""}
                                readOnly
                            />

                        </div>

                    </div>

                    <div className="row">

                        <div className="col-md-6 mb-3">

                            <label className="fw-bold">
                                Interview Time
                            </label>

                            <input
                                type="time"
                                className="form-control"
                                value={interview.interview_time || ""}
                                readOnly
                            />

                        </div>

                        <div className="col-md-6 mb-3">

                            <label className="fw-bold">
                                Interview Mode
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                value={interview.interview_mode || ""}
                                readOnly
                            />

                        </div>

                    </div>

                    <div className="mb-3">

                        <label className="fw-bold">
                            Location / Meeting Link
                        </label>

                        <input
                            type="text"
                            className="form-control"
                            value={interview.location || ""}
                            readOnly
                        />

                    </div>

                    <div className="mb-3">

                        <label className="fw-bold">
                            Interviewer
                        </label>

                        <input
                            type="text"
                            className="form-control"
                            value={interview.interviewer_name || ""}
                            readOnly
                        />

                    </div>

                    <div className="row">

                        <div className="col-md-6 mb-3">

                            <label className="fw-bold">
                                Status
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                value={interview.status || ""}
                                readOnly
                            />

                        </div>

                        <div className="col-md-6 mb-3">

                            <label className="fw-bold">
                                Result
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                value={interview.result || ""}
                                readOnly
                            />

                        </div>

                    </div>

                    <div className="mb-4">

                        <label className="fw-bold">
                            Remarks
                        </label>

                        <textarea
                            rows="4"
                            className="form-control"
                            value={interview.remarks || ""}
                            readOnly
                        />

                    </div>

                    <button
                        className="btn btn-secondary"
                        onClick={() =>
                            navigate("/admin/interviews")
                        }
                    >
                        Back
                    </button>

                </div>

            </div>

        </div>

    );

}

export default ViewInterview;