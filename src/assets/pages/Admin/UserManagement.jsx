import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    FaUserGraduate,
    FaUserTie,
    FaBuilding,
    FaSearch,
} from "react-icons/fa";

import {
    getUsers,
    deleteUser,
} from "../../../services/userService";

function UserManagement() {

    const [users, setUsers] = useState([]);

    const [search, setSearch] = useState("");

    // No card selected by default
    const [selectedRole, setSelectedRole] = useState("");

    useEffect(() => {

        loadUsers();

    }, []);

    const loadUsers = async () => {

        try {

            const data = await getUsers();

            console.log(data);

            setUsers(data);

        }

        catch (err) {

            console.log(err);

        }

    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this user?"))

            return;

        await deleteUser(id);

        loadUsers();

    };

    // Card Counts

    const students = users.filter(

        (user) => user.role === "student"

    ).length;

    const officers = users.filter(

        (user) => user.role === "officer"

    ).length;

    const recruiters = users.filter(

        (user) => user.role === "recruiter"

    ).length;

    // Search + Role Filter

    const filteredUsers = users.filter((user) => {

        const searchMatch =

            user.username
                .toLowerCase()
                .includes(search.toLowerCase())

            ||

            user.email
                .toLowerCase()
                .includes(search.toLowerCase());

        const roleMatch =

            selectedRole === ""

                ? false

                : user.role === selectedRole;

        return searchMatch && roleMatch;

    });

    return (

        <div className="container-fluid">

            {/* Header */}

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="fw-bold">

                        User Management

                    </h2>

                    <p className="text-muted">

                        Manage Students, Placement Officers and Recruiters

                    </p>

                </div>

                <Link

                    to="/admin/users/create"

                    className="btn btn-dark rounded-pill px-4"

                >

                    + Create User

                </Link>

            </div>
                        {/* Search */}

            <div className="card shadow border-0 rounded-4 mb-4">

                <div className="card-body">

                    <div className="input-group">

                        <span className="input-group-text bg-white border-end-0">

                            <FaSearch />

                        </span>

                        <input
                            type="text"
                            className="form-control border-start-0"
                            placeholder="Search username or email..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />

                    </div>

                </div>

            </div>

            {/* Role Cards */}

            <div className="row g-4 mb-4">

                {/* Students */}

                <div className="col-lg-4">

                    <div
                        className={`card shadow rounded-4 border-0 h-100 ${
                            selectedRole === "student"
                                ? "bg-primary text-white"
                                : ""
                        }`}
                        style={{ cursor: "pointer" }}
                        onClick={() =>
                            setSelectedRole("student")
                        }
                    >

                        <div className="card-body d-flex align-items-center">

                            <FaUserGraduate
                                size={45}
                                className={
                                    selectedRole === "student"
                                        ? "text-white"
                                        : "text-primary"
                                }
                            />

                            <div className="ms-3">

                                <h2 className="fw-bold mb-0">

                                    {students}

                                </h2>

                                <small>

                                    Students

                                </small>

                            </div>

                        </div>

                    </div>

                </div>

                {/* Officers */}

                <div className="col-lg-4">

                    <div
                        className={`card shadow rounded-4 border-0 h-100 ${
                            selectedRole === "officer"
                                ? "bg-success text-white"
                                : ""
                        }`}
                        style={{ cursor: "pointer" }}
                        onClick={() =>
                            setSelectedRole("officer")
                        }
                    >

                        <div className="card-body d-flex align-items-center">

                            <FaUserTie
                                size={45}
                                className={
                                    selectedRole === "officer"
                                        ? "text-white"
                                        : "text-success"
                                }
                            />

                            <div className="ms-3">

                                <h2 className="fw-bold mb-0">

                                    {officers}

                                </h2>

                                <small>

                                    Placement Officers

                                </small>

                            </div>

                        </div>

                    </div>

                </div>

                {/* Recruiters */}

                <div className="col-lg-4">

                    <div
                        className={`card shadow rounded-4 border-0 h-100 ${
                            selectedRole === "recruiter"
                                ? "bg-danger text-white"
                                : ""
                        }`}
                        style={{ cursor: "pointer" }}
                        onClick={() =>
                            setSelectedRole("recruiter")
                        }
                    >

                        <div className="card-body d-flex align-items-center">

                            <FaBuilding
                                size={45}
                                className={
                                    selectedRole === "recruiter"
                                        ? "text-white"
                                        : "text-danger"
                                }
                            />

                            <div className="ms-3">

                                <h2 className="fw-bold mb-0">

                                    {recruiters}

                                </h2>

                                <small>

                                    Recruiters

                                </small>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            {/* Empty State */}

            {!selectedRole && (

                <div className="card shadow border-0 rounded-4">

                    <div className="card-body text-center py-5">

                        <h4>

                            Select a category

                        </h4>

                        <p className="text-muted">

                            Click Students, Placement Officers or Recruiters to view users.

                        </p>

                    </div>

                </div>

            )}

            {/* User Table */}

            {selectedRole && (

                <div className="card shadow border-0 rounded-4">

                    <div className="table-responsive">

                        <table className="table table-hover align-middle mb-0">

                            <thead className="table-dark">

                                <tr>

                                    <th>ID</th>

                                    <th>User</th>

                                    <th>Email</th>

                                    <th>Role</th>

                                    <th className="text-center">

                                        Action

                                    </th>

                                </tr>

                            </thead>

                            <tbody>

                                {filteredUsers.length > 0 ? (

                                    filteredUsers.map((user) => (

                                        <tr key={user.id}>

                                                                                   <td>

                                                #{user.id}

                                            </td>

                                            <td>

                                                <div className="d-flex align-items-center">

                                                    <img
                                                        src={`https://ui-avatars.com/api/?name=${user.username}&background=random&color=fff`}
                                                        alt={user.username}
                                                        className="rounded-circle me-3"
                                                        width="45"
                                                        height="45"
                                                    />

                                                    <strong>

                                                        {user.username}

                                                    </strong>

                                                </div>

                                            </td>

                                            <td>

                                                {user.email}

                                            </td>

                                            <td>

                                                {user.role === "student" && (

                                                    <span className="badge bg-primary">

                                                        Student

                                                    </span>

                                                )}

                                                {user.role === "officer" && (

                                                    <span className="badge bg-success">

                                                        Placement Officer

                                                    </span>

                                                )}

                                                {user.role === "recruiter" && (

                                                    <span className="badge bg-danger">

                                                        Recruiter

                                                    </span>

                                                )}

                                                {user.role === "admin" && (

                                                    <span className="badge bg-dark">

                                                        Admin

                                                    </span>

                                                )}

                                            </td>

                                            <td className="text-center">

                                                <button
                                                    className="btn btn-outline-danger btn-sm rounded-pill"
                                                    onClick={() =>
                                                        handleDelete(user.id)
                                                    }
                                                >

                                                    Delete

                                                </button>

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>

                                        <td
                                            colSpan="5"
                                            className="text-center py-5"
                                        >

                                            <h5 className="text-muted">

                                                No users found

                                            </h5>

                                        </td>

                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            )}

        </div>

    );

}

export default UserManagement;
                                           