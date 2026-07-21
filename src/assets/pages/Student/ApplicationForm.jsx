import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { getJob } from "../../../services/jobService";
import { getMyProfile } from "../../../services/studentService";
import { applyJob } from "../../../services/applicationService";

function ApplicationForm() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [job, setJob] = useState(null);
    const [profile, setProfile] = useState(null);

    const [coverLetter, setCoverLetter] = useState("");
    const [resume, setResume] = useState(null);

    const [loading, setLoading] = useState(false);
    const [agree, setAgree] = useState(false);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {

        try {

            const jobData = await getJob(id);
            const profileData = await getMyProfile();

            setJob(jobData);
            setProfile(profileData);

        } catch (error) {

            console.log(error);

        }

    };

    const handleSubmit = async () => {

    if (!agree) {

        toast.warning("Please accept the declaration.");

        return;

    }

    try {

        setLoading(true);

        const formData = new FormData();

        formData.append("job", job.id);

        formData.append("cover_letter", coverLetter);

        if (resume) {

            formData.append("resume", resume);

        }

        await applyJob(formData);

        toast.success("Application submitted successfully!");

        navigate("/student/applications");

    }

    catch (error) {

        console.log(error.response?.data);

        if (error.response?.data?.error) {

            toast.error(error.response.data.error);

        }

        else {

            toast.error("Application failed.");

        }

    }

    finally {

        setLoading(false);

    }

};
    if (!job || !profile) {

        return (

            <div className="text-center mt-5">

                <h4>Loading...</h4>

            </div>

        );

    }

    return (

        <div className="container-fluid">

            <div className="card shadow border-0 rounded-4">

                <div className="card-body p-5">

                    <h2 className="fw-bold mb-4">

                        Apply for Job

                    </h2>

                    <div className="alert alert-light border">

                        <h4>{job.title}</h4>

                        <h6 className="text-muted">

                            {job.company_name}

                        </h6>

                    </div>

                    <hr />

                    <h4 className="fw-bold mb-3">

                        Personal Information

                    </h4>

                    <div className="row">

                        <div className="col-md-6 mb-3">

                            <label>Name</label>

                            <input
                                className="form-control"
                                value={profile.username}
                                disabled
                            />

                        </div>

                        <div className="col-md-6 mb-3">

                            <label>Email</label>

                            <input
                                className="form-control"
                                value={profile.email}
                                disabled
                            />

                        </div>

                        <div className="col-md-6 mb-3">

                            <label>Phone</label>

                            <input
                                className="form-control"
                                value={profile.phone}
                                disabled
                            />

                        </div>

                        <div className="col-md-6 mb-3">

                            <label>Department</label>

                            <input
                                className="form-control"
                                value={profile.department}
                                disabled
                            />

                        </div>

                        <div className="col-md-6 mb-3">

                            <label>Course</label>

                            <input
                                className="form-control"
                                value={profile.course}
                                disabled
                            />

                        </div>

                        <div className="col-md-6 mb-3">

                            <label>CGPA</label>

                            <input
                                className="form-control"
                                value={profile.cgpa}
                                disabled
                            />

                        </div>

                    </div>

                    <hr />

                    <h4 className="fw-bold mb-3">

                        Professional Information

                    </h4>

                    <div className="mb-3">

                        <label>Skills</label>

                        <textarea
                            className="form-control"
                            rows="3"
                            value={profile.skills}
                            disabled
                        />

                    </div>

                    <div className="row">

                        <div className="col-md-4 mb-3">

                            <label>LinkedIn</label>

                            <input
                                className="form-control"
                                value={profile.linkedin || ""}
                                disabled
                            />

                        </div>

                        <div className="col-md-4 mb-3">

                            <label>GitHub</label>

                            <input
                                className="form-control"
                                value={profile.github || ""}
                                disabled
                            />

                        </div>

                        <div className="col-md-4 mb-3">

                            <label>Portfolio</label>

                            <input
                                className="form-control"
                                value={profile.portfolio || ""}
                                disabled
                            />

                        </div>

                    </div>

                    <hr />
                                        <h4 className="fw-bold mb-3">

                        Resume

                    </h4>

                    {profile.resume && (

                        <div className="mb-3">

                            <a
                                href={profile.resume}
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-outline-dark"
                            >
                                View Current Resume
                            </a>

                        </div>

                    )}

                    <div className="mb-4">

                        <label className="form-label">

                            Upload New Resume (Optional)

                        </label>

                        <input
                            type="file"
                            className="form-control"
                            onChange={(e) =>
                                setResume(e.target.files[0])
                            }
                        />

                        <small className="text-muted">

                            Leave empty to use your profile resume.

                        </small>

                    </div>

                    <hr />

                    <h4 className="fw-bold mb-3">

                        Cover Letter

                    </h4>

                    <textarea
                        className="form-control"
                        rows="6"
                        placeholder="Write your cover letter..."
                        value={coverLetter}
                        onChange={(e) =>
                            setCoverLetter(e.target.value)
                        }
                    />

                    <div className="form-check mt-4">

                        <input
                            className="form-check-input"
                            type="checkbox"
                            id="agree"
                            checked={agree}
                            onChange={(e) =>
                                setAgree(e.target.checked)
                            }
                        />

                        <label
                            className="form-check-label"
                            htmlFor="agree"
                        >
                            I certify that all the information provided is correct.
                        </label>

                    </div>

                    <div className="d-flex justify-content-end mt-5">

                        <button
                            className="btn btn-outline-secondary me-2"
                            onClick={() => navigate(-1)}
                        >
                            Back
                        </button>

                        <button
                            className="btn btn-dark"
                            onClick={handleSubmit}
                            disabled={loading}
                        >
                            {loading
                                ? "Submitting..."
                                : "Submit Application"}
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default ApplicationForm;