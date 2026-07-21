import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getJobApplications } from "../../../services/applicationService";

function JobApplications() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);

    useEffect(() => {

        loadApplications();

    }, [id]);

    const loadApplications = async () => {

        try {

            const data = await getJobApplications(id);

            setApplications(data);

        }

        catch (error) {

            console.log(error);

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

                        <h5>No Applications Found</h5>

                    </div>

                </div>

            ) : (

                applications.map((application) => (

                    <div
                        className="card shadow border-0 rounded-4 mb-4"
                        key={application.id}
                    >

                        <div className="card-body">

                            <div className="d-flex justify-content-between">

                                <div>

                                    <h4>

                                        {application.student_name}

                                    </h4>

                                    <p>

                                        {application.department}

                                    </p>

                                </div>

                                <span className="badge bg-primary">

                                    {application.status}

                                </span>

                            </div>

                            <hr />

                            <div className="row">

                                <div className="col-md-6">

                                    <p>

                                        <strong>Email :</strong>

                                        {" "}

                                        {application.student_email}

                                    </p>

                                    <p>

                                        <strong>Course :</strong>

                                        {" "}

                                        {application.course}

                                    </p>

                                    <p>

                                        <strong>CGPA :</strong>

                                        {" "}

                                        {application.cgpa}

                                    </p>

                                </div>

                                <div className="col-md-6">

                                    <p>

                                        <strong>Skills :</strong>

                                        {" "}

                                        {application.skills}

                                    </p>

                                    <p>

                                        <strong>Applied :</strong>

                                        {" "}

                                        {new Date(
                                            application.applied_at
                                        ).toLocaleDateString("en-GB")}

                                    </p>

                                </div>

                            </div>

                            <div className="mt-3">

                                <button
                                    className="btn btn-dark"
                                    onClick={() =>
                                        navigate(
                                            `/officer/students/${application.student}` 
                                        )
                                        
                                    }
                                >

                                    View Student Profile

                                </button>

                            </div>

                        </div>

                    </div>

                ))

            )}

        </div>

    );
console.log("Student ID:", application.student);
}

export default JobApplications;