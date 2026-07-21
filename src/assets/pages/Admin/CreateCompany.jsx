import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createCompany } from "../../../services/companyService";
import { toast } from "react-toastify";
function CreateCompany() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        user: "",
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

            const data = new FormData();

            Object.keys(formData).forEach((key) => {

                data.append(key, formData[key]);

            });

            await createCompany(data);

            toast.success("Company created successfully!");

            navigate("/admin/companies");

        }

        catch (error) {

            console.log(error);

            toast.error("Failed to create company");

        }

    };

    return (

        <div className="container mt-4">

            <div className="card shadow">

                <div className="card-header">

                    <h3>Create Company</h3>

                </div>

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label>User ID</label>

                                <input
                                    type="number"
                                    name="user"
                                    className="form-control"
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Company Name</label>

                                <input
                                    type="text"
                                    name="company_name"
                                    className="form-control"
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
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Email</label>

                                <input
                                    type="email"
                                    name="email"
                                    className="form-control"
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
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Website</label>

                                <input
                                    type="text"
                                    name="website"
                                    className="form-control"
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Recruiter Name</label>

                                <input
                                    type="text"
                                    name="recruiter_name"
                                    className="form-control"
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Recruiter Designation</label>

                                <input
                                    type="text"
                                    name="recruiter_designation"
                                    className="form-control"
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-12 mb-3">

                                <label>Address</label>

                                <textarea
                                    name="address"
                                    className="form-control"
                                    rows="3"
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-12 mb-3">

                                <label>Description</label>

                                <textarea
                                    name="description"
                                    className="form-control"
                                    rows="3"
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-12 mb-3">

                                <label>Logo</label>

                                <input
                                    type="file"
                                    name="logo"
                                    className="form-control"
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary"
                        >
                            Save Company
                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default CreateCompany;