import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createJob } from "../../../services/jobService";
import { toast } from "react-toastify";
function CreateJob() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        title: "",
        description: "",
        requirements: "",
        location: "",
        salary_package: "",
        job_type: "full_time",
        vacancies: 1,
        minimum_cgpa: "",
        skills_required: "",
        application_deadline: "",
        status: "draft",

    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value,

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            await createJob(formData);

            toast.error("Job created successfully.");

            navigate("/recruiter/jobs");

        }

        catch (error) {

            console.log(error.response?.data);

            toast.error("Unable to create job.");

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="container-fluid">

            <div className="card shadow border-0 rounded-4">

                <div className="card-body p-5">

                    <h2 className="fw-bold mb-4">

                        Create New Job

                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Job Title

                                </label>

                                <input
                                    type="text"
                                    name="title"
                                    className="form-control"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Location

                                </label>

                                <input
                                    type="text"
                                    name="location"
                                    className="form-control"
                                    value={formData.location}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Salary Package

                                </label>

                                <input
                                    type="text"
                                    name="salary_package"
                                    className="form-control"
                                    value={formData.salary_package}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Job Type

                                </label>

                                <select
                                    name="job_type"
                                    className="form-select"
                                    value={formData.job_type}
                                    onChange={handleChange}
                                >

                                    <option value="full_time">

                                        Full Time

                                    </option>

                                    <option value="part_time">

                                        Part Time

                                    </option>

                                    <option value="internship">

                                        Internship

                                    </option>

                                </select>

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Vacancies

                                </label>

                                <input
                                    type="number"
                                    name="vacancies"
                                    className="form-control"
                                    value={formData.vacancies}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Minimum CGPA

                                </label>

                                <input
                                    type="number"
                                    step="0.01"
                                    name="minimum_cgpa"
                                    className="form-control"
                                    value={formData.minimum_cgpa}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Application Deadline

                                </label>

                                <input
                                    type="date"
                                    name="application_deadline"
                                    className="form-control"
                                    value={formData.application_deadline}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Status

                                </label>

                                <select
                                    name="status"
                                    className="form-select"
                                    value={formData.status}
                                    onChange={handleChange}
                                >

                                    <option value="draft">

                                        Draft

                                    </option>

                                    <option value="published">

                                        Published

                                    </option>

                                </select>

                            </div>

                        </div>

                        <div className="mb-3">

                            <label className="form-label">

                                Description

                            </label>

                            <textarea
                                rows="4"
                                name="description"
                                className="form-control"
                                value={formData.description}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="mb-3">

                            <label className="form-label">

                                Requirements

                            </label>

                            <textarea
                                rows="4"
                                name="requirements"
                                className="form-control"
                                value={formData.requirements}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="mb-4">

                            <label className="form-label">

                                Skills Required

                            </label>

                            <textarea
                                rows="3"
                                name="skills_required"
                                className="form-control"
                                placeholder="Python, Django, React"
                                value={formData.skills_required}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="d-flex justify-content-end">

                            <button
                                type="button"
                                className="btn btn-outline-secondary me-2"
                                onClick={() => navigate("/recruiter/jobs")}
                            >

                                Cancel

                            </button>

                            <button
                                type="submit"
                                className="btn btn-dark"
                                disabled={loading}
                            >

                                {loading
                                    ? "Creating..."
                                    : "Create Job"}

                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default CreateJob;