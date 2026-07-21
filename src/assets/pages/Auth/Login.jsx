import React, { useState } from "react";
import { loginUser, getProfile } from "../../../services/authService";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/Login.css";
import { toast } from "react-toastify";

import { getMyCompany } from "../../../services/companyService";
import { FaEye, FaEyeSlash, FaArrowLeft } from "react-icons/fa";


function Login() {

    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [username, setUsername] = useState("");
    const [loading, setLoading] = useState(false);
    const [password, setPassword] = useState("");

    const handleLogin = async () => {

    try{

        setLoading(true);

        const tokens = await loginUser(username,password);

        localStorage.setItem("access",tokens.access);

        localStorage.setItem("refresh",tokens.refresh);

        const user = await getProfile(tokens.access);

        localStorage.setItem("user",JSON.stringify(user));

        if(user.role==="admin"){

            navigate("/admin");

        }

        else if(user.role==="officer"){

            navigate("/officer");

        }

        else if(user.role==="recruiter"){

    try{

        const company = await getMyCompany();

        const completed =

            company.company_name &&
            company.industry &&
            company.email &&
            company.phone &&
            company.address &&
            company.recruiter_name;

        if(completed){

            navigate("/recruiter");

        }

        else{

            navigate("/recruiter/company");

        }

    }

    catch{

        navigate("/recruiter/company");

    }

}
        else if(user.role==="student"){

            navigate("/student");

        }

    }

    catch(error){

        toast.error("Invalid Username or Password");

    }

    finally{

        setLoading(false);

    }

};

    return (

        <div className="login-page">

            {/* Background Blur */}

            <div className="bg-circle circle1"></div>

            <div className="bg-circle circle2"></div>

            <div className="bg-circle circle3"></div>

            <div className="login-card"><div
    className="back-btn"
    onClick={() => navigate("/")}
>
    <FaArrowLeft className="me-2" />
    Back
</div>




                <h2>

                    PlacementHub

                </h2>

                <p>

                    Welcome Back

                </p>

                <div className="input-group-custom">

                    <label>

                        Username

                    </label>

                    <input

                        type="text"

                        placeholder="Enter Username"

                        value={username}

                        onChange={(e) => setUsername(e.target.value)}

                    />

                </div>

                <div className="input-group-custom">

    <label>Password</label>

    <div className="input-wrapper">

        <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
        />

        <span
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
        >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
        </span>

    </div>

    <div className="forgot-password">

        <Link to="/forgot-password">

            Forgot Password?

        </Link>

    </div>

</div>

                <button

    className="login-btn"

    onClick={handleLogin}

    disabled={loading}

>

    {

        loading ?

        <>

            <span className="spinner"></span>

            Signing In...

        </>

        :

        "Sign In"

    }

</button>

                <div className="login-footer">

    <strong>PlacementHub</strong>

    <br />

    Placement Management System

</div>

<div className="login-copy">

    © 2026 PlacementHub. All Rights Reserved.

</div>
            </div>

        </div>

    );

}

export default Login;