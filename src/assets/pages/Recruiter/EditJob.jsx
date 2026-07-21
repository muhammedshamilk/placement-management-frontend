import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getJob, updateJob } from "../../../services/jobService";
import { toast } from "react-toastify";
function EditJob() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({

        title: "",

        description: "",

        requirements: "",

        location: "",

        salary_package: "",

        job_type: "",

        vacancies: 1,

        minimum_cgpa: "",

        skills_required: "",

        application_deadline: "",

        status: "draft",

    });

    useEffect(() => {

        loadJob();

    }, []);

    const loadJob = async () => {

        try {

            const data = await getJob(id);

            setFormData(data);

        }

        catch (error) {

            console.log(error);

        }

    };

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

        await updateJob(id, formData);

        toast.success("Job updated successfully!");

        navigate("/recruiter/jobs");

    }

    catch (error) {

        console.log(error.response?.data);

        if (error.response?.data?.detail) {

            toast.error(error.response.data.detail);

        }

        else if (error.response?.data?.error) {

            toast.error(error.response.data.error);

        }

        else {

            toast.error("Failed to update job.");

        }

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

                        Edit Job

                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label>Job Title</label>

                                <input
                                    className="form-control"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Location</label>

                                <input
                                    className="form-control"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Salary Package</label>

                                <input
                                    className="form-control"
                                    name="salary_package"
                                    value={formData.salary_package}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Job Type</label>

                                <select
                                    className="form-select"
                                    name="job_type"
                                    value={formData.job_type}
                                    onChange={handleChange}
                                >

                                    <option value="full_time">Full Time</option>

                                    <option value="part_time">Part Time</option>

                                    <option value="internship">Internship</option>

                                </select>

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Vacancies</label>

                                <input
                                    type="number"
                                    className="form-control"
                                    name="vacancies"
                                    value={formData.vacancies}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Minimum CGPA</label>

                                <input
                                    className="form-control"
                                    name="minimum_cgpa"
                                    value={formData.minimum_cgpa}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Deadline</label>

                                <input
                                    type="date"
                                    className="form-control"
                                    name="application_deadline"
                                    value={formData.application_deadline}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Status</label>

                                <select
                                    className="form-select"
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                >

                                    <option value="draft">Draft</option>

                                    <option value="published">Published</option>

                                </select>

                            </div>

                        </div>

                        <div className="mb-3">

                            <label>Description</label>

                            <textarea
                                rows="4"
                                className="form-control"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="mb-3">

                            <label>Requirements</label>

                            <textarea
                                rows="4"
                                className="form-control"
                                name="requirements"
                                value={formData.requirements}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="mb-4">

                            <label>Skills Required</label>

                            <textarea
                                rows="3"
                                className="form-control"
                                name="skills_required"
                                value={formData.skills_required}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="text-end">

                            <button
                                type="button"
                                className="btn btn-outline-secondary me-2"
                                onClick={() => navigate(-1)}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="btn btn-dark"
                                disabled={loading}
                            >
                                {loading ? "Updating..." : "Update Job"}
                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default EditJob;