import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";
import "../../styles/Login.css";

function ResetPassword() {

    const navigate = useNavigate();

    const location = useLocation();

    const email = location.state?.email || "";

    const otp = location.state?.otp || "";

    const [password, setPassword] = useState("");

    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);

    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [loading, setLoading] = useState(false);

    const handleSubmit = async(e)=>{

        e.preventDefault();

        try{

            setLoading(true);

            await axios.post(

                "http://127.0.0.1:8000/api/accounts/reset-password/",

                {

                    email,

                    otp,

                    password,

                    confirm_password:confirmPassword

                }

            );

            toast.success("Password Reset Successfully");

            navigate("/");

        }

        catch(error){

            toast.error(

                error.response?.data?.error ||

                "Unable to reset password."

            );

        }

        finally{

            setLoading(false);

        }

    };

    return(

        <div className="login-page">

            <div className="bg-circle circle1"></div>

            <div className="bg-circle circle2"></div>

            <div className="bg-circle circle3"></div>

            <div className="login-card">

                <div className="logo-circle">

                    PH

                </div>

                <h2>

                    Create New Password

                </h2>

                <p>

                    Your new password must be different from your previous password.

                </p>

                <form onSubmit={handleSubmit}>

                    <div className="input-group-custom">

                        <label>

                            New Password

                        </label>

                        <div className="input-wrapper">

                            <input

                                type={showPassword ? "text" : "password"}

                                placeholder="Enter new password"

                                value={password}

                                onChange={(e)=>setPassword(e.target.value)}

                                required

                            />

                            <span

                                className="password-toggle"

                                onClick={()=>setShowPassword(!showPassword)}

                            >

                                {

                                    showPassword ?

                                    <FaEyeSlash/> :

                                    <FaEye/>

                                }

                            </span>

                        </div>

                    </div>

                    <div className="input-group-custom">

                        <label>

                            Confirm Password

                        </label>

                        <div className="input-wrapper">

                            <input

                                type={showConfirmPassword ? "text" : "password"}

                                placeholder="Confirm password"

                                value={confirmPassword}

                                onChange={(e)=>setConfirmPassword(e.target.value)}

                                required

                            />

                            <span

                                className="password-toggle"

                                onClick={()=>setShowConfirmPassword(!showConfirmPassword)}

                            >

                                {

                                    showConfirmPassword ?

                                    <FaEyeSlash/> :

                                    <FaEye/>

                                }

                            </span>

                        </div>

                    </div>

                    <button

                        className="login-btn"

                        disabled={loading}

                    >

                        {

                            loading ?

                            "Updating..." :

                            "Reset Password"

                        }

                    </button>

                </form>

                <div className="forgot-password">

                    <Link to="/">

                        Back to Login

                    </Link>

                </div>

            </div>

        </div>

    );

}

export default ResetPassword;