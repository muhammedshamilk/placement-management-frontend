import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
    getInterview,
    updateInterview,
} from "../../../services/interviewService";

function EditInterview() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({

        interview_date: "",

        interview_time: "",

        interview_mode: "online",

        interview_location: "",

        interviewer_name: "",

        notes: "",

        status: "scheduled",

    });

    useEffect(() => {

        loadInterview();

    }, []);

    const loadInterview = async () => {

        try {

            const data = await getInterview(id);

            setFormData({

                interview_date: data.interview_date,

                interview_time: data.interview_time,

                interview_mode: data.interview_mode,

                interview_location: data.interview_location,

                interviewer_name: data.interviewer_name,

                notes: data.notes || "",

                status: data.status,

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

        await updateInterview(id, formData);

        toast.success("Interview updated successfully!");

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

            toast.error("Unable to update interview.");

        }

    }

    finally {

        setLoading(false);

    }

};

    return (

        <div className="container-fluid">

            <div className="row justify-content-center">

                <div className="col-lg-8">

                    <div className="card shadow border-0 rounded-4">

                        <div className="card-body p-5">

                            <h2 className="fw-bold mb-4">

                                Edit Interview

                            </h2>

                            <form onSubmit={handleSubmit}>

                                <div className="row">

                                    <div className="col-md-6 mb-3">

                                        <label>Date</label>

                                        <input
                                            type="date"
                                            name="interview_date"
                                            className="form-control"
                                            value={formData.interview_date}
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                    <div className="col-md-6 mb-3">

                                        <label>Time</label>

                                        <input
                                            type="time"
                                            name="interview_time"
                                            className="form-control"
                                            value={formData.interview_time}
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                    <div className="col-md-6 mb-3">

                                        <label>Mode</label>

                                        <select
                                            name="interview_mode"
                                            className="form-select"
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

                                        <label>Status</label>

                                        <select
                                            name="status"
                                            className="form-select"
                                            value={formData.status}
                                            onChange={handleChange}
                                        >

                                            <option value="scheduled">

                                                Scheduled

                                            </option>

                                            <option value="completed">

                                                Completed

                                            </option>

                                            <option value="cancelled">

                                                Cancelled

                                            </option>

                                        </select>

                                    </div>

                                    <div className="col-12 mb-3">

                                        <label>Location</label>

                                        <input
                                            type="text"
                                            name="interview_location"
                                            className="form-control"
                                            value={formData.interview_location}
                                            onChange={handleChange}
                                        />

                                    </div>

                                    <div className="col-12 mb-3">

                                        <label>Interviewer</label>

                                        <input
                                            type="text"
                                            name="interviewer_name"
                                            className="form-control"
                                            value={formData.interviewer_name}
                                            onChange={handleChange}
                                        />

                                    </div>

                                    <div className="col-12 mb-4">

                                        <label>Notes</label>

                                        <textarea
                                            rows="4"
                                            name="notes"
                                            className="form-control"
                                            value={formData.notes}
                                            onChange={handleChange}
                                        />

                                    </div>

                                </div>

                                <div className="text-end">

                                    <button
                                        className="btn btn-dark"
                                        disabled={loading}
                                    >

                                        {loading
                                            ? "Updating..."
                                            : "Update Interview"}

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

export default EditInterview;