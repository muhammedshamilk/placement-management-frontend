import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getCompanies } from "../../../services/companyService";

function Companies() {

    const navigate = useNavigate();

    const [companies, setCompanies] = useState([]);

    useEffect(() => {

        loadCompanies();

    }, []);

    const loadCompanies = async () => {

        try {

            const data = await getCompanies();

            setCompanies(data);

        }

        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="container-fluid">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2 className="fw-bold">

                    Companies

                </h2>

            </div>

            <div className="row">

                {companies.length === 0 ? (

                    <div className="col-12">

                        <div className="card shadow border-0 rounded-4">

                            <div className="card-body text-center p-5">

                                No Companies Found

                            </div>

                        </div>

                    </div>

                ) : (

                    companies.map((company) => (

                        <div
                            className="col-lg-4 mb-4"
                            key={company.id}
                        >

                            <div className="card shadow border-0 rounded-4 h-100">

                                <div className="card-body">

                                    <h4 className="fw-bold">

                                        {company.company_name}

                                    </h4>

                                    <hr />

                                    <p>

                                        <strong>Industry :</strong>

                                        {" "}

                                        {company.industry}

                                    </p>

                                    <p>

                                        <strong>Recruiter :</strong>

                                        {" "}

                                        {company.recruiter_name}

                                    </p>

                                    <p>

                                        <strong>Email :</strong>

                                        {" "}

                                        {company.email}

                                    </p>

                                    <button
                                        className="btn btn-dark w-100"
                                        onClick={() =>
                                            navigate(
                                                `/officer/companies/${company.id}`
                                            )
                                        }
                                    >

                                        View Company

                                    </button>

                                </div>

                            </div>

                        </div>

                    ))

                )}

            </div>

        </div>

    );

}

export default Companies;