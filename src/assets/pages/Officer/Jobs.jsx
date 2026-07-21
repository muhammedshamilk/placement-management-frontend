import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getJobs } from "../../../services/jobService";

function Jobs() {

    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        loadJobs();
    }, []);

    const loadJobs = async () => {

        try {

            const data = await getJobs();

            setJobs(data);

        }

        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="container-fluid">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2 className="fw-bold">

                    Jobs

                </h2>

            </div>

            <div className="row">

                {jobs.length === 0 ? (

                    <div className="col-12">

                        <div className="card shadow border-0 rounded-4">

                            <div className="card-body text-center p-5">

                                No Jobs Found

                            </div>

                        </div>

                    </div>

                ) : (

                    jobs.map((job) => (

                        <div
                            className="col-lg-4 mb-4"
                            key={job.id}
                        >

                            <div className="card shadow border-0 rounded-4 h-100">

                                <div className="card-body">

                                    <h4 className="fw-bold">

                                        {job.title}

                                    </h4>

                                    <hr />

                                    <p>

                                        <strong>Company :</strong>

                                        {" "}

                                        {job.company_name}

                                    </p>

                                    <p>

                                        <strong>Location :</strong>

                                        {" "}

                                        {job.location}

                                    </p>

                                    <p>

                                        <strong>Type :</strong>

                                        {" "}

                                        {job.job_type}

                                    </p>

                                    <p>

                                        <strong>Salary :</strong>

                                        {" "}

                                        {job.salary_package}

                                    </p>

                                    <button
                                        className="btn btn-dark w-100"
                                        onClick={() =>
                                            navigate(
                                                `/officer/jobs/${job.id}`
                                            )
                                        }
                                    >

                                        View Details

                                    </button>

                                </div>

                            </div>

                        </div>

                    ))

                )}

            </div>

        </div>

    );

}

export default Jobs;