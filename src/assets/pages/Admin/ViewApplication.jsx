import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getApplication } from "../../../services/applicationService";

function ViewApplication() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [application, setApplication] = useState(null);

    useEffect(() => {

        loadApplication();

    }, []);

    const loadApplication = async () => {

        try {

            const data = await getApplication(id);

            setApplication(data);

        }

        catch (err) {

            console.log(err);

        }

    };

    if (!application) {

        return <h4>Loading...</h4>;

    }

    return (

        <div className="container">

            <div className="card shadow">

                <div className="card-header">

                    <h3>Application Details</h3>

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
                                value={application.student_name}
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
                                value={application.company_name}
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
                                value={application.job_title}
                                readOnly
                            />

                        </div>

                        <div className="col-md-6 mb-3">

                            <label className="fw-bold">
                                Applied Date
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                value={application.applied_at}
                                readOnly
                            />

                        </div>

                    </div>

                    <div className="row">

                        <div className="col-md-6 mb-3">

                            <label className="fw-bold">
                                Status
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                value={application.status}
                                readOnly
                            />

                        </div>

                        <div className="col-md-6 mb-3">

                            <label className="fw-bold">
                                Resume
                            </label>

                            <br />

                            {

                                application.resume ?

                                    <a
                                        href={application.resume}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn btn-success"
                                    >

                                        View Resume

                                    </a>

                                    :

                                    <span>
                                        No Resume Uploaded
                                    </span>

                            }

                        </div>

                    </div>

                    <div className="mb-4">

                        <label className="fw-bold">
                            Remarks
                        </label>

                        <textarea
                            className="form-control"
                            rows="4"
                            value={application.remarks || ""}
                            readOnly
                        />

                    </div>

                    <button
                        className="btn btn-secondary"
                        onClick={() =>
                            navigate("/admin/applications")
                        }
                    >

                        Back

                    </button>

                </div>

            </div>

        </div>

    );

}

export default ViewApplication;