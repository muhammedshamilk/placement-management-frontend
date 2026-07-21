import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {

    FaBuilding,

    FaUserTie,

    FaPhone,

    FaCheckCircle,

    FaTimesCircle,

    FaSearch,

} from "react-icons/fa";

import {

    getCompanies,

    deleteCompany,

} from "../../../services/companyService";

function Companies() {

    const [companies, setCompanies] = useState([]);

    const [search, setSearch] = useState("");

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

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(

            "Are you sure you want to delete this company?"

        );

        if (!confirmDelete) return;

        try {

            await deleteCompany(id);

            alert("Company deleted successfully.");

            loadCompanies();

        }

        catch (error) {

            console.log(error);

            alert("Failed to delete company.");

        }

    };

    const filteredCompanies = companies.filter((company) =>

        company.company_name

            .toLowerCase()

            .includes(search.toLowerCase()) ||

        company.industry

            .toLowerCase()

            .includes(search.toLowerCase()) ||

        company.recruiter_name

            .toLowerCase()

            .includes(search.toLowerCase())

    );

    return (

        <div className="container-fluid">

            {/* ================= HEADER ================= */}

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="fw-bold">

                        Company Management

                    </h2>

                    <p className="text-muted mb-0">

                        Manage all registered companies.

                    </p>

                </div>

                <Link

                    to="/admin/companies/create"

                    className="btn btn-primary"

                >

                    + Add Company

                </Link>

            </div>

            {/* ================= SEARCH ================= */}

            <div className="card shadow border-0 rounded-4 mb-4">

                <div className="card-body">

                    <div className="row align-items-center">

                        <div className="col-md-8">

                            <div className="input-group">

                                <span className="input-group-text">

                                    <FaSearch />

                                </span>

                                <input

                                    type="text"

                                    className="form-control"

                                    placeholder="Search Company, Industry or Recruiter..."

                                    value={search}

                                    onChange={(e) =>

                                        setSearch(e.target.value)

                                    }

                                />

                            </div>

                        </div>

                        <div className="col-md-4 text-end">

                            <span className="fw-semibold">

                                Total Companies :

                                <span className="text-primary ms-2">

                                    {filteredCompanies.length}

                                </span>

                            </span>

                        </div>

                    </div>

                </div>

            </div>

            {/* ================= COMPANY CARDS ================= */}

            <div className="row">
              {

    filteredCompanies.length > 0 ?

    filteredCompanies.map((company) => (

        <div

            className="col-xl-6 mb-4"

            key={company.id}

        >

            <div className="card shadow border-0 rounded-4 h-100 company-card">

                <div className="card-body">

                    {/* ================= HEADER ================= */}

                    <div className="d-flex justify-content-between align-items-center">

                        <div className="d-flex align-items-center">

                            <img

                                src={`https://ui-avatars.com/api/?name=${company.company_name}&background=2563eb&color=fff&size=128`}

                                alt="Company"

                                className="rounded-circle me-3"

                                style={{

                                    width: "70px",

                                    height: "70px",

                                }}

                            />

                            <div>

                                <h5 className="fw-bold mb-1">

                                    {company.company_name}

                                </h5>

                                <small className="text-muted">

                                    {company.industry}

                                </small>

                            </div>

                        </div>

                        {

                            company.is_active ?

                            <span className="badge bg-success">

                                Active

                            </span>

                            :

                            <span className="badge bg-danger">

                                Inactive

                            </span>

                        }

                    </div>

                    <hr />

                    {/* ================= DETAILS ================= */}

                    <div className="row">

                        <div className="col-md-6 mb-3">

                            <small className="text-muted">

                                Recruiter

                            </small>

                            <h6 className="mt-1">

                                <FaUserTie className="me-2 text-primary" />

                                {company.recruiter_name}

                            </h6>

                        </div>

                        <div className="col-md-6 mb-3">

                            <small className="text-muted">

                                Phone

                            </small>

                            <h6 className="mt-1">

                                <FaPhone className="me-2 text-success" />

                                {company.phone}

                            </h6>

                        </div>

                        <div className="col-md-12">

                            <small className="text-muted">

                                Company Status

                            </small>

                            <div className="mt-2">

                                {

                                    company.is_active ?

                                    <span className="text-success fw-semibold">

                                        <FaCheckCircle className="me-2" />

                                        Currently Recruiting

                                    </span>

                                    :

                                    <span className="text-danger fw-semibold">

                                        <FaTimesCircle className="me-2" />

                                        Not Recruiting

                                    </span>

                                }

                            </div>

                        </div>

                    </div>

                    <hr />

                    {/* ================= ACTIONS ================= */}

                    <div className="d-flex justify-content-end gap-2">

                

                        <button

                            className="btn btn-danger"

                            onClick={() => handleDelete(company.id)}

                        >

                            Delete

                        </button>

                    </div>

                </div>

            </div>

        </div>

    ))

    :
                <div className="col-12">

                <div className="card shadow border-0 rounded-4">

                    <div className="card-body text-center py-5">

                        <FaBuilding
                            size={60}
                            className="text-secondary mb-3"
                        />

                        <h3>

                            No Companies Found

                        </h3>

                        <p className="text-muted">

                            No companies match your search.

                        </p>

                    </div>

                </div>

            </div>

}

            </div>

        </div>

    );

}

export default Companies;