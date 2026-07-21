import { useEffect, useState } from "react";
import { getMyApplications } from "../../../services/applicationService";

function Applications() {

    const [applications, setApplications] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadApplications();
    }, []);

    const loadApplications = async () => {

        try {

            const data = await getMyApplications();

            setApplications(data);

        } catch (error) {

            console.log(error);

        }

    };

    const filteredApplications = applications.filter((application) =>
        application.job_title.toLowerCase().includes(search.toLowerCase()) ||
        application.company_name.toLowerCase().includes(search.toLowerCase())
    );

    const getStatusBadge = (status) => {

        switch (status) {

            case "applied":
                return "bg-warning text-dark";

            case "under_review":
                return "bg-primary";

            case "shortlisted":
                return "bg-info text-dark";

            case "interview_scheduled":
                return "bg-secondary";

            case "selected":
                return "bg-success";

            case "rejected":
                return "bg-danger";

            default:
                return "bg-dark";

        }

    };

    return (

        <div className="container-fluid">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="fw-bold">
                        My Applications
                    </h2>

                    <p className="text-muted">
                        Track your job applications.
                    </p>

                </div>

                <input
                    type="text"
                    className="form-control w-25"
                    placeholder="Search..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            <div className="row">

                {filteredApplications.length === 0 ? (

                    <div className="text-center mt-5">

                        <h4>No Applications Found</h4>

                    </div>

                ) : (

                    filteredApplications.map((application) => (

                        <div
                            className="col-lg-6 mb-4"
                            key={application.id}
                        >

                            <div className="card shadow border-0 rounded-4 h-100">

                                <div className="card-body">

                                    <h4 className="fw-bold">

                                        {application.job_title}

                                    </h4>

                                    <h6 className="text-secondary mb-3">

                                        {application.company_name}

                                    </h6>

                                    <p>

                                        <strong>Applied On :</strong>{" "}

                                        {new Date(
                                            application.applied_at
                                        ).toLocaleDateString(
                                            "en-GB",
                                            {
                                                day: "2-digit",
                                                month: "short",
                                                year: "numeric",
                                            }
                                        )}

                                    </p>

                                    <p>

                                        <strong>Status :</strong>{" "}

                                        <span
                                            className={`badge ${getStatusBadge(
                                                application.status
                                            )}`}
                                        >

                                            {application.status.replaceAll(
                                                "_",
                                                " "
                                            )}

                                        </span>

                                    </p>

                                </div>

                            </div>

                        </div>

                    ))

                )}

            </div>

        </div>

    );

}

export default Applications;