import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getRecruiterStudent } from "../../../services/studentService";

function StudentProfile() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [student, setStudent] = useState(null);

    // Temporary status (later we'll load this from the application)
    const [application] = useState({
        status: "applied",
    });

    useEffect(() => {
        loadStudent();
    }, []);

    const loadStudent = async () => {

        try {

            const data = await getRecruiterStudent(id);

            setStudent(data);

        } catch (error) {

            console.log(error);

        }

    };

    if (!student) {

        return (
            <div className="text-center mt-5">
                <h4>Loading...</h4>
            </div>
        );

    }

    return (

        <div className="container-fluid">

            <button
                className="btn btn-outline-secondary mb-4"
                onClick={() => navigate(-1)}
            >
                ← Back
            </button>

            <div className="row">

                {/* Left Card */}

                <div className="col-lg-4">

                    <div className="card shadow border-0 rounded-4">

                        <div className="card-body text-center">

                            <img
                                src={`https://ui-avatars.com/api/?name=${student.username}&background=111827&color=fff&size=180`}
                                className="rounded-circle mb-3"
                                width="150"
                                height="150"
                                alt=""
                            />

                            <h2 className="fw-bold">
                                {student.username}
                            </h2>

                            <p className="text-muted mb-2">
                                {student.department} Student
                            </p>

                            <span
                                className={`badge fs-6 px-3 py-2 ${
                                    application.status === "applied"
                                        ? "bg-primary"
                                        : application.status === "under_review"
                                        ? "bg-warning text-dark"
                                        : application.status === "shortlisted"
                                        ? "bg-info text-dark"
                                        : application.status === "selected"
                                        ? "bg-success"
                                        : "bg-danger"
                                }`}
                            >
                                {application.status
                                    .replace("_", " ")
                                    .toUpperCase()}
                            </span>

                            <hr />

                            <div className="d-grid gap-2">

                                {student.resume && (

                                    <a
                                        href={student.resume}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn btn-dark"
                                    >
                                        📄 View Resume
                                    </a>

                                )}

                                {student.linkedin && (

                                    <a
                                        href={student.linkedin}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn btn-primary"
                                    >
                                        🔗 LinkedIn
                                    </a>

                                )}

                                {student.github && (

                                    <a
                                        href={student.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn btn-dark"
                                    >
                                        💻 GitHub
                                    </a>

                                )}

                                {student.portfolio && (

                                    <a
                                        href={student.portfolio}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn btn-success"
                                    >
                                        🌐 Portfolio
                                    </a>

                                )}

                            </div>

                        </div>

                    </div>

                </div>

                {/* Right Card */}

                <div className="col-lg-8">

                    <div className="card shadow border-0 rounded-4">

                        <div className="card-body">

                            <h3 className="fw-bold mb-4">
                                Student Information
                            </h3>

                            <div className="row">

                                <div className="col-md-6 mb-3">

                                    <label>Name</label>

                                    <input
                                        className="form-control"
                                        value={student.username || ""}
                                        disabled
                                    />

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label>Email</label>

                                    <input
                                        className="form-control"
                                        value={student.email || ""}
                                        disabled
                                    />

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label>Phone</label>

                                    <input
                                        className="form-control"
                                        value={student.phone || ""}
                                        disabled
                                    />

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label>Department</label>

                                    <input
                                        className="form-control"
                                        value={student.department || ""}
                                        disabled
                                    />

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label>Course</label>

                                    <input
                                        className="form-control"
                                        value={student.course || ""}
                                        disabled
                                    />

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label>CGPA</label>

                                    <input
                                        className="form-control"
                                        value={student.cgpa || ""}
                                        disabled
                                    />

                                </div>

                            </div>

                            <hr />

                            <h4 className="fw-bold mb-3">

                                Skills

                            </h4>

                            <div>

                                {student.skills?.split(",").map((skill, index) => (

                                    <span
                                        key={index}
                                        className="badge bg-dark me-2 mb-2 p-2"
                                    >
                                        {skill.trim()}
                                    </span>

                                ))}

                            </div>

                            <hr />

                            <h4 className="fw-bold mb-3">

                                Professional Links

                            </h4>

                            <div className="row">

                                <div className="col-md-4 mb-3">

                                    <a
                                        href={student.linkedin}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn btn-primary w-100"
                                    >
                                        LinkedIn
                                    </a>

                                </div>

                                <div className="col-md-4 mb-3">

                                    <a
                                        href={student.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn btn-dark w-100"
                                    >
                                        GitHub
                                    </a>

                                </div>

                                <div className="col-md-4 mb-3">

                                    <a
                                        href={student.portfolio}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn btn-success w-100"
                                    >
                                        Portfolio
                                    </a>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default StudentProfile;