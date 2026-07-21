import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../../styles/Login.css";

function ForgotPassword() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();

        try{

            setLoading(true);

            await axios.post(
                "http://127.0.0.1:8000/api/accounts/forgot-password/",
                {
                    email
                }
            );

            navigate("/verify-otp",{

                state:{ email }

            });

        }

        catch(error){

            alert(

                error.response?.data?.error ||

                "Unable to send OTP."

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

                    Forgot Password

                </h2>

                <p>

                    Enter your registered email to receive an OTP.

                </p>

                <form onSubmit={handleSubmit}>

                    <div className="input-group-custom">

                        <label>

                            Email Address

                        </label>

                        <input

                            type="email"

                            placeholder="Enter your email"

                            value={email}

                            onChange={(e)=>setEmail(e.target.value)}

                            required

                        />

                    </div>

                    <button

                        className="login-btn"

                        disabled={loading}

                    >

                        {

                            loading ?

                            "Sending OTP..." :

                            "Send OTP"

                        }

                    </button>

                </form>

                <div className="forgot-password">

                    <Link to="/login">

                        ← Back to Login

                    </Link>

                </div>

            </div>

        </div>

    );

}

export default ForgotPassword;