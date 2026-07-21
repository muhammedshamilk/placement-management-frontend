import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getMyCompany } from "../../../services/companyService";

function Company() {

    const navigate = useNavigate();
    const [company, setCompany] = useState(null);

    const [formData, setFormData] = useState({});

    const [editMode, setEditMode] = useState(false);

    const [firstLogin, setFirstLogin] = useState(false);

    useEffect(() => {

        loadCompany();

    }, []);

    const loadCompany = async () => {

    try {

        const data = await getMyCompany();

        console.log(data);

        setCompany(data);

        setFormData({

            ...data,

            logo: null,

        });

        const completed =

            data.company_name &&
            data.industry &&
            data.email &&
            data.phone &&
            data.address &&
            data.recruiter_name;

        if (!completed) {

            setEditMode(true);

            setFirstLogin(true);

        }

        else {

            setEditMode(false);

            setFirstLogin(false);

        }

    }

    catch (error) {

        console.log(error);

    }

};
const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({

        ...formData,

        [name]: value,

    });

};

    if (!company) {

        return (

            <div className="container-fluid">

                <h4 className="text-center mt-5">

                    Loading...

                </h4>

            </div>

        );

    }

    return (

        <div className="container-fluid">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2 className="fw-bold">

                    Company Profile

                </h2>

                <button
                    className="btn btn-dark"
                    onClick={() =>
                        navigate("/recruiter/company/edit")
                    }
                >
                    Edit Profile
                </button>

            </div>

            <div className="card shadow border-0 rounded-4">

                <div className="card-body p-5">

                    <div className="row">

                        <div className="col-md-3 text-center">

    {company.logo ? (

       <img
    src={
        company.logo.startsWith("http")
            ? company.logo
            : `http://127.0.0.1:8000${company.logo}`
    }
    alt="Company Logo"
    className="shadow rounded-4"
    style={{
        width: "180px",
        height: "180px",
        objectFit: "cover",
        border: "3px solid #000",
    }}
/>

    ) : (

        <div
            className="border rounded-4 d-flex justify-content-center align-items-center mx-auto bg-light"
            style={{
                width: "180px",
                height: "180px",
            }}
        >

            No Logo

        </div>

    )}

    <div className="mt-3">

        <span className="badge bg-dark">

            Verified Company

        </span>

    </div>

</div>
                        <div className="col-md-9">

                            <h2 className="fw-bold">

                                {company.company_name}

                            </h2>

                            <h5 className="text-secondary">

                                {company.industry}

                            </h5>

                            <hr />

                            <div className="row">

                                <div className="col-md-6">

                                    <p>

                                        <strong>Email:</strong>

                                        {" "}

                                        {company.email}

                                    </p>

                                    <p>

                                        <strong>Phone:</strong>

                                        {" "}

                                        {company.phone}

                                    </p>

                                   <p>

    <strong>Website:</strong>{" "}

    {company.website ? (

        <a
            href={company.website}
            target="_blank"
            rel="noreferrer"
        >
            {company.website}
        </a>

    ) : (

        "-"

    )}

</p>
                                </div>

                                <div className="col-md-6">

                                    <p>

                                        <strong>Recruiter:</strong>

                                        {" "}

                                        {company.recruiter_name}

                                    </p>

                                    <p>

                                        <strong>Designation:</strong>

                                        {" "}

                                        {company.recruiter_designation}

                                    </p>

                                    <p>

                                        <strong>Username:</strong>

                                        {" "}

                                        {company.username}

                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                    <hr />

                    <h5 className="fw-bold">

                        Address

                    </h5>

                    <p>

                        {company.address}

                    </p>

                    <hr />

                    <div className="card border-0 bg-light mt-4">

    <div className="card-body">

        <h5 className="fw-bold mb-3">

            About Company

        </h5>

        <p className="mb-0">

            {company.description || "No company description available."}

        </p>

    </div>

</div>

                </div>

            </div>

        </div>

    );

}

export default Company;