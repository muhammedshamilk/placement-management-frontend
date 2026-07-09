import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getCompanies,
  deleteCompany,
} from "../../../services/companyService";

function Companies() {
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    loadCompanies();
  }, []);

  const loadCompanies = async () => {
    try {
      const data = await getCompanies();

      console.log(data);

      setCompanies(data);
    } catch (error) {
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
    } catch (error) {
      console.log(error);

      alert("Failed to delete company.");
    }
  };

  return (
    <div className="container-fluid">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2>Companies</h2>

        <Link
          to="/admin/companies/create"
          className="btn btn-primary"
        >
          + Add Company
        </Link>

      </div>

      <table className="table table-bordered table-hover">

        <thead className="table-dark">

          <tr>

            <th>Company</th>

            <th>Industry</th>

            <th>Recruiter</th>

            <th>Phone</th>

            <th>Status</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {companies.length > 0 ? (
            companies.map((company) => (
              <tr key={company.id}>

                <td>{company.company_name}</td>

                <td>{company.industry}</td>

                <td>{company.recruiter_name}</td>

                <td>{company.phone}</td>

                <td>
                  {company.is_active ? (
                    <span className="badge bg-success">
                      Active
                    </span>
                  ) : (
                    <span className="badge bg-danger">
                      Inactive
                    </span>
                  )}
                </td>

                <td>

                  <Link
                    to={`/admin/companies/edit/${company.id}`}
                    className="btn btn-warning btn-sm me-2"
                  >
                    Edit
                  </Link>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(company.id)}
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="6"
                className="text-center"
              >
                No Companies Found
              </td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  );
}

export default Companies;