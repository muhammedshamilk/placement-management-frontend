import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
    getMyCompany,
    updateMyCompany,
} from "../../../services/companyService";

function EditCompany() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [logoPreview, setLogoPreview] = useState("");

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

    useEffect(() => {

        loadCompany();

    }, []);

    const loadCompany = async () => {

        try {

            const data = await getMyCompany();

            setFormData({

                company_name: data.company_name || "",

                industry: data.industry || "",

                website: data.website || "",

                email: data.email || "",

                phone: data.phone || "",

                address: data.address || "",

                recruiter_name: data.recruiter_name || "",

                recruiter_designation:
                    data.recruiter_designation || "",

                description: data.description || "",

                logo: null,

            });

            setLogoPreview(data.logo || "");

        }

        catch (error) {

            console.log(error);

        }

    };

    const handleChange = (e) => {

        const { name, value, files } = e.target;

        if (files) {

            setFormData({

                ...formData,

                [name]: files[0],

            });

            setLogoPreview(

                URL.createObjectURL(files[0])

            );

        }

        else {

            setFormData({

                ...formData,

                [name]: value,

            });

        }

    };

    const handleSubmit = async (e) => {

    e.preventDefault();

    try {

        setLoading(true);

        const data = new FormData();

        data.append("company_name", formData.company_name);
        data.append("industry", formData.industry);
        data.append("website", formData.website);
        data.append("email", formData.email);
        data.append("phone", formData.phone);
        data.append("address", formData.address);
        data.append("recruiter_name", formData.recruiter_name);
        data.append(
            "recruiter_designation",
            formData.recruiter_designation
        );
        data.append("description", formData.description);

        if (formData.logo) {

            data.append("logo", formData.logo);

        }

        await updateMyCompany(data);

        toast.success("Company updated successfully!");

        navigate("/recruiter/company");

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

            toast.error("Unable to update company.");

        }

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

                                Edit Company Profile

                            </h2>

                            <form onSubmit={handleSubmit}>

                                <div className="row">

                                    <div className="col-12 text-center mb-4">

                                        {logoPreview ? (

                                            <img

                                                src={logoPreview}

                                                alt="Company Logo"

                                                style={{
                                                    width: "140px",
                                                    height: "140px",
                                                    objectFit: "cover",
                                                    borderRadius: "15px",
                                                    border: "2px solid #ddd",
                                                    padding: "5px",
                                                    background: "#fff"
                                                }}

                                            />

                                        ) : (

                                            <div
                                                className="border rounded d-flex justify-content-center align-items-center mx-auto"
                                                style={{
                                                    width: "140px",
                                                    height: "140px",
                                                    fontSize: "18px",
                                                    color: "#666"
                                                }}
                                            >

                                                No Logo

                                            </div>

                                        )}

                                    </div>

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

                                        <label>Email</label>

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
                                            accept="image/*"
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
                                        type="submit"
                                        className="btn btn-dark"
                                        disabled={loading}
                                    >

                                        {loading
                                            ? "Updating..."
                                            : "Update Company"}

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

export default EditCompany;