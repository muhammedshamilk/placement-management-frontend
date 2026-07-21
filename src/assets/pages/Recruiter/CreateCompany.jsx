import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { createMyCompany } from "../../../services/companyService";

function CreateCompany() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({

        company_name: "",

        industry: "",

        website: "",

        email: "",

        phone: "",

        address: "",

        recruiter_name: "",

        recruiter_designation: "",

        description: "",

        logo: null,

    });

    const handleChange = (e) => {

        const { name, value, files } = e.target;

        setFormData({

            ...formData,

            [name]: files ? files[0] : value,

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const data = new FormData();

            Object.keys(formData).forEach((key) => {

                data.append(key, formData[key]);

            });

            await createMyCompany(data);

            toast.success("Company created successfully!");

            navigate("/recruiter/company");

        }

        catch (error) {

            console.log(error.response?.data);

            toast.error("Failed to create company.");

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="container-fluid">

            <div className="row justify-content-center">

                <div className="col-lg-9">

                    <div className="card shadow border-0 rounded-4">

                        <div className="card-body p-5">

                            <h2 className="fw-bold mb-4">

                                Create Company Profile

                            </h2>

                            <form onSubmit={handleSubmit}>

                                <h5 className="mb-3">

                                    Company Information

                                </h5>

                                <div className="row">

                                    <div className="col-md-6 mb-3">

                                        <label>Company Name</label>

                                        <input
                                            type="text"
                                            name="company_name"
                                            className="form-control"
                                            value={formData.company_name}
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                    <div className="col-md-6 mb-3">

                                        <label>Industry</label>

                                        <input
                                            type="text"
                                            name="industry"
                                            className="form-control"
                                            value={formData.industry}
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                    <div className="col-md-6 mb-3">

                                        <label>Website</label>

                                        <input
                                            type="url"
                                            name="website"
                                            className="form-control"
                                            value={formData.website}
                                            onChange={handleChange}
                                        />

                                    </div>

                                    <div className="col-md-6 mb-3">

                                        <label>Company Email</label>

                                        <input
                                            type="email"
                                            name="email"
                                            className="form-control"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                    <div className="col-md-6 mb-3">

                                        <label>Phone</label>

                                        <input
                                            type="text"
                                            name="phone"
                                            className="form-control"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                    <div className="col-md-6 mb-3">

                                        <label>Recruiter Name</label>

                                        <input
                                            type="text"
                                            name="recruiter_name"
                                            className="form-control"
                                            value={formData.recruiter_name}
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                    <div className="col-md-6 mb-3">

                                        <label>Designation</label>

                                        <input
                                            type="text"
                                            name="recruiter_designation"
                                            className="form-control"
                                            value={formData.recruiter_designation}
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                    <div className="col-md-6 mb-3">

                                        <label>Company Logo</label>

                                        <input
                                            type="file"
                                            name="logo"
                                            className="form-control"
                                            onChange={handleChange}
                                        />

                                    </div>

                                    <div className="col-12 mb-3">

                                        <label>Address</label>

                                        <textarea
                                            name="address"
                                            rows="3"
                                            className="form-control"
                                            value={formData.address}
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                    <div className="col-12 mb-4">

                                        <label>Description</label>

                                        <textarea
                                            name="description"
                                            rows="4"
                                            className="form-control"
                                            value={formData.description}
                                            onChange={handleChange}
                                        />

                                    </div>

                                </div>

                                <div className="text-end">

                                    <button
                                        className="btn btn-dark px-4"
                                        disabled={loading}
                                    >

                                        {loading
                                            ? "Creating..."
                                            : "Create Company"}

                                    </button>

                                </div>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default CreateCompany;