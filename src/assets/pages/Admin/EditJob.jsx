import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
    getJob,
    updateJob
} from "../../../services/jobService";

import { getCompanies } from "../../../services/companyService";

function EditJob() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [companies, setCompanies] = useState([]);

    const [formData, setFormData] = useState({

        company: "",

        title: "",

        description: "",

        location: "",

        salary_package: "",

        job_type: "",

        experience: "",

        skills_required: "",

        vacancies: "",

        application_deadline: "",

        status: "",

    });

    useEffect(() => {

        loadCompanies();

        loadJob();

    }, []);

    const loadCompanies = async () => {

        try {

            const data = await getCompanies();

            setCompanies(data);

        }

        catch (err) {

            console.log(err);

        }

    };

    const loadJob = async () => {

        try {

            const data = await getJob(id);

            setFormData(data);

        }

        catch (err) {

            console.log(err);

        }

    };

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await updateJob(id, formData);

            toast.succes("Job Updated Successfully");

            navigate("/admin/jobs");

        }

        catch (err) {

            console.log(err);

            toast.erro("Failed to Update Job");

        }

    };

    return (

        <div className="container">

            <div className="card shadow">

                <div className="card-header">

                    <h3>Edit Job</h3>

                </div>

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">

                            <label>Company</label>

                            <select
                                className="form-select"
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                            >

                                <option value="">
                                    Select Company
                                </option>

                                {

                                    companies.map(company => (

                                        <option
                                            key={company.id}
                                            value={company.id}
                                        >

                                            {company.company_name}

                                        </option>

                                    ))

                                }

                            </select>

                        </div>

                        <div className="mb-3">

                            <label>Job Title</label>

                            <input
                                type="text"
                                className="form-control"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="mb-3">

                            <label>Description</label>

                            <textarea
                                className="form-control"
                                rows="4"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label>Location</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Salary Package</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="salary_package"
                                    value={formData.salary_package}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label>Job Type</label>

                                <select
                                    className="form-select"
                                    name="job_type"
                                    value={formData.job_type}
                                    onChange={handleChange}
                                >

                                    <option value="Full Time">Full Time</option>

                                    <option value="Part Time">Part Time</option>

                                    <option value="Internship">Internship</option>

                                    <option value="Remote">Remote</option>

                                </select>

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Experience</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="experience"
                                    value={formData.experience}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                        <div className="mb-3">

                            <label>Skills Required</label>

                            <textarea
                                className="form-control"
                                rows="3"
                                name="skills_required"
                                value={formData.skills_required}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="row">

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

                                <label>Application Deadline</label>

                                <input
                                    type="date"
                                    className="form-control"
                                    name="application_deadline"
                                    value={formData.application_deadline}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                        <div className="mb-4">

                            <label>Status</label>

                            <select
                                className="form-select"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                            >

                                <option value="Open">Open</option>

                                <option value="Closed">Closed</option>

                            </select>

                        </div>

                        <button
                            className="btn btn-success me-2"
                            type="submit"
                        >
                            Update Job
                        </button>

                        <button
                            className="btn btn-secondary"
                            type="button"
                            onClick={() => navigate("/admin/jobs")}
                        >
                            Cancel
                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default EditJob;