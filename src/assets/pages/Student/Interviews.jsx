import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getMyInterviews } from "../../../services/interviewService";

function Interviews() {

    const navigate = useNavigate();

    const [interviews, setInterviews] = useState([]);

    useEffect(() => {

        loadInterviews();

    }, []);

    const loadInterviews = async () => {

        try {

            const data = await getMyInterviews();

            setInterviews(data);

        }

        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="container-fluid">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="fw-bold">

                        My Interviews

                    </h2>

                    <p className="text-muted">

                        Track your upcoming interviews and results.

                    </p>

                </div>

            </div>

            {interviews.length === 0 ? (

                <div className="card shadow border-0 rounded-4">

                    <div className="card-body text-center py-5">

                        <h5>No Interviews Scheduled</h5>

                        <p className="text-muted">

                            You don't have any interviews yet.

                        </p>

                    </div>

                </div>

            ) : (

                <div className="row">

                    {interviews.map((interview) => (

                        <div
                            className="col-lg-6 mb-4"
                            key={interview.id}
                        >

                            <div className="card shadow border-0 rounded-4 h-100">

                                <div className="card-body">

                                    <div className="d-flex justify-content-between">

                                        <div>

                                            <h4 className="fw-bold">

                                                {interview.job_title}

                                            </h4>

                                            <p className="text-muted mb-0">

                                                {interview.company_name}

                                            </p>

                                        </div>

                                        <span className="badge bg-dark">

                                            {interview.result}

                                        </span>

                                    </div>

                                    <hr />

                                    <p>

                                        <strong>Date :</strong>

                                        {" "}

                                        {interview.interview_date}

                                    </p>

                                    <p>

                                        <strong>Time :</strong>

                                        {" "}

                                        {interview.interview_time}

                                    </p>

                                    <p>

                                        <strong>Mode :</strong>

                                        {" "}

                                        {interview.interview_mode}

                                    </p>

                                    <p>

                                        <strong>Status :</strong>

                                        {" "}

                                        {interview.status}

                                    </p>

                                    <div className="text-end">

                                        <button
                                            className="btn btn-dark"
                                            onClick={() =>
                                                navigate(
                                                    `/student/interviews/${interview.id}`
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

            )}

        </div>

    );

}

export default Interviews;