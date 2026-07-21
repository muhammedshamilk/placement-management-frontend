import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
    getInterview,
    updateInterviewResult,
} from "../../../services/interviewService";

function InterviewResult() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({

        result: "pending",

        feedback: "",

    });

    useEffect(() => {

        loadInterview();

    }, []);

    const loadInterview = async () => {

        try {

            const data = await getInterview(id);

            setFormData({

                result: data.result,

                feedback: data.feedback || "",

            });

        }

        catch (error) {

            console.log(error);

        }

    };

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value,

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            await updateInterviewResult(id, formData);

            alert("Interview result updated successfully.");

            navigate("/recruiter/interviews");

        }

        catch (error) {

            console.log(error.response?.data);

            alert("Unable to update interview result.");

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="container-fluid">

            <div className="row justify-content-center">

                <div className="col-lg-7">

                    <div className="card shadow border-0 rounded-4">

                        <div className="card-body p-5">

                            <h2 className="fw-bold mb-4">

                                Interview Result

                            </h2>

                            <form onSubmit={handleSubmit}>

                                <div className="mb-4">

                                    <label className="form-label">

                                        Result

                                    </label>

                                    <select
                                        name="result"
                                        className="form-select"
                                        value={formData.result}
                                        onChange={handleChange}
                                    >

                                        <option value="pending">

                                            Pending

                                        </option>

                                        <option value="selected">

                                            Selected

                                        </option>

                                        <option value="rejected">

                                            Rejected

                                        </option>

                                    </select>

                                </div>

                                <div className="mb-4">

                                    <label className="form-label">

                                        Feedback

                                    </label>

                                    <textarea
                                        rows="5"
                                        name="feedback"
                                        className="form-control"
                                        value={formData.feedback}
                                        onChange={handleChange}
                                        placeholder="Enter interview feedback..."
                                    />

                                </div>

                                <div className="text-end">

                                    <button
                                        type="submit"
                                        className="btn btn-success"
                                        disabled={loading}
                                    >

                                        {loading
                                            ? "Saving..."
                                            : "Save Result"}

                                    </button>

                                </div>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default InterviewResult;