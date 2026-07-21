import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createInterview } from "../../../services/interviewService";
import { toast } from "react-toastify";
function CreateInterview() {

    const navigate = useNavigate();

    const { applicationId } = useParams();

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({

        application: applicationId,

        interview_date: "",

        interview_time: "",

        interview_mode: "online",

        interview_location: "",

        interviewer_name: "",

        notes: "",

    });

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

        await createInterview(formData);

        toast.success("Interview scheduled successfully!");

        navigate("/recruiter/interviews");

    }

    catch (error) {

        console.log(error.response?.data);

        if (error.response?.data?.detail) {

            toast.error(error.response.data.detail);

        }

        else if (error.response?.data?.error) {

            toast.error(error.response.data.error);

        }

        else {

            toast.error("Failed to schedule interview.");

        }

    }

    finally {

        setLoading(false);

    }

};

    return (

        <div className="container-fluid">

            <div className="card shadow border-0 rounded-4">

                <div className="card-body p-5">

                    <h2 className="fw-bold mb-4">

                        Schedule Interview

                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Interview Date

                                </label>

                                <input
                                    type="date"
                                    className="form-control"
                                    name="interview_date"
                                    value={formData.interview_date}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Interview Time

                                </label>

                                <input
                                    type="time"
                                    className="form-control"
                                    name="interview_time"
                                    value={formData.interview_time}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Interview Mode

                                </label>

                                <select
                                    className="form-select"
                                    name="interview_mode"
                                    value={formData.interview_mode}
                                    onChange={handleChange}
                                >

                                    <option value="online">

                                        Online

                                    </option>

                                    <option value="offline">

                                        Offline

                                    </option>

                                </select>

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Interview Location / Meeting Link

                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="interview_location"
                                    value={formData.interview_location}
                                    onChange={handleChange}
                                    placeholder="Google Meet Link or Office Address"
                                    required
                                />

                            </div>

                        </div>

                        <div className="mb-3">

                            <label className="form-label">

                                Interviewer Name

                            </label>

                            <input
                                type="text"
                                className="form-control"
                                name="interviewer_name"
                                value={formData.interviewer_name}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="mb-4">

                            <label className="form-label">

                                Notes

                            </label>

                            <textarea
                                rows="5"
                                className="form-control"
                                name="notes"
                                value={formData.notes}
                                onChange={handleChange}
                                placeholder="Interview instructions..."
                            />

                        </div>

                        <div className="d-flex justify-content-end">

                            <button
                                type="button"
                                className="btn btn-outline-secondary me-2"
                                onClick={() => navigate(-1)}
                            >

                                Cancel

                            </button>

                            <button
                                type="submit"
                                className="btn btn-dark"
                                disabled={loading}
                            >

                                {loading
                                    ? "Scheduling..."
                                    : "Schedule Interview"}

                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default CreateInterview;