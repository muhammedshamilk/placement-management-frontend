import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getCompany } from "../../../services/companyService";

function CompanyProfile() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [company, setCompany] = useState(null);

    useEffect(() => {

        loadCompany();

    }, [id]);

    const loadCompany = async () => {

        try {

            const data = await getCompany(id);

            setCompany(data);

        }

        catch (error) {

            console.log(error);

        }

    };

    if (!company) {

        return (

            <div className="container-fluid">

                Loading...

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
                    className="btn btn-outline-secondary"
                    onClick={() => navigate(-1)}
                >
                    Back
                </button>

            </div>

            <div className="card shadow border-0 rounded-4">

                <div className="card-body p-4">

                    <div className="row">

                        <div className="col-md-6">

                            <p><strong>Company :</strong> {company.company_name}</p>

                            <p><strong>Industry :</strong> {company.industry}</p>

                            <p><strong>Email :</strong> {company.email}</p>

                            <p><strong>Phone :</strong> {company.phone}</p>

                            <p><strong>Website :</strong> {company.website}</p>

                        </div>

                        <div className="col-md-6">

                            <p><strong>Recruiter :</strong> {company.recruiter_name}</p>

                            <p><strong>Designation :</strong> {company.recruiter_designation}</p>

                            <p><strong>Address :</strong> {company.address}</p>

                        </div>

                    </div>

                    <hr />

                    <h5>Description</h5>

                    <p>

                        {company.description}

                    </p>

                </div>

            </div>

        </div>

    );

}

export default CompanyProfile;