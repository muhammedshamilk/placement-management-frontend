import React, { useState } from "react";
import { loginUser,getProfile } from "../../../services/authService";
import { useNavigate } from "react-router-dom";
function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

const handleLogin = async () => {
  try {

    const tokens = await loginUser(username, password);

    localStorage.setItem("access", tokens.access);
    localStorage.setItem("refresh", tokens.refresh);

    const user = await getProfile(tokens.access);

    localStorage.setItem("user", JSON.stringify(user));

    if (user.role === "admin") {
      navigate("/admin");
    }

    else if (user.role === "officer") {
      navigate("/officer");
    }

    else if (user.role === "recruiter") {
      navigate("/recruiter");
    }

    else if (user.role === "student") {
      navigate("/student");
    }

  } catch (error) {
    alert("Invalid Username or Password");
  }
};

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">

        <div className="col-md-4">

          <div className="card shadow">

            <div className="card-body">

              <h3 className="text-center mb-4">
                Placement Management System
              </h3>

              <div className="mb-3">
                <label>Username</label>

                <input
                  type="text"
                  className="form-control"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label>Password</label>

                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button
                className="btn btn-primary w-100"
                onClick={handleLogin}
              >
                Login
              </button>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Login;