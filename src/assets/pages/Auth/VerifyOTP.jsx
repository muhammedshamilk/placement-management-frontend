import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "../../styles/Login.css";

function VerifyOTP() {

    const navigate = useNavigate();

    const location = useLocation();

    const email = location.state?.email || "";

    const [otp, setOtp] = useState("");

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();

        try{

            setLoading(true);

            await axios.post(

                "http://127.0.0.1:8000/api/accounts/verify-otp/",

                {

                    email,

                    otp

                }

            );

            toast.success("OTP Verified Successfully");

            navigate("/reset-password",{

                state:{

                    email,

                    otp

                }

            });

        }

        catch(error){

            toast.error(

                error.response?.data?.error ||

                "Invalid OTP."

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

                    Verify OTP

                </h2>

                <p>

                    Enter the OTP sent to

                    <br />

                    <strong>{email}</strong>

                </p>

                <form onSubmit={handleSubmit}>

                    <div className="input-group-custom">

                        <label>

                            One Time Password

                        </label>

                        <input

                            type="text"

                            placeholder="Enter 6-digit OTP"

                            value={otp}

                            maxLength={6}

                            onChange={(e)=>setOtp(e.target.value)}

                            required

                        />

                    </div>

                    <button

                        className="login-btn"

                        disabled={loading}

                    >

                        {

                            loading ?

                            "Verifying..." :

                            "Verify OTP"

                        }

                    </button>

                </form>

                <div className="forgot-password">

                    <Link to="/forgot-password">

                        ← Back

                    </Link>

                </div>

            </div>

        </div>

    );

}

export default VerifyOTP;