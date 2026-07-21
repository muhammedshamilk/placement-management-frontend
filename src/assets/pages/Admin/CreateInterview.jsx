import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { createInterview } from "../../../services/interviewService";
import { getApplications } from "../../../services/applicationService";

function CreateInterview() {

    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);

    const [formData, setFormData] = useState({

        application: "",

        interview_date: "",

        interview_time: "",

        interview_mode: "Online",

        location: "",

        interviewer_name: "",

        status: "Scheduled",

        result: "Pending",

        remarks: "",

    });

    useEffect(() => {

        loadApplications();

    }, []);

    const loadApplications = async () => {

        try {

            const data = await getApplications();

            setApplications(data);

        }

        catch (err) {

            console.log(err);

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

            await createInterview(formData);

            toast.success("Interview scheduled successfully!");

            navigate("/admin/interviews");

        }

        catch (err) {

            console.log(err);

            toast.error("Failed to Schedule Interview");

        }

    };

    return (

        <div className="container">

            <div className="card shadow">

                <div className="card-header">

                    <h3>Schedule Interview</h3>

                </div>

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">

                            <label>Application</label>

                            <select
                                className="form-select"
                                name="application"
                                value={formData.application}
                                onChange={handleChange}
                                required
                            >

                                <option value="">
                                    Select Application
                                </option>

                                {

                                    applications.map(app => (

                                        <option
                                            key={app.id}
                                            value={app.id}
                                        >

                                            {app.student_name} - {app.job_title}

                                        </option>

                                    ))

                                }

                            </select>

                        </div>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label>Interview Date</label>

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

                                <label>Interview Time</label>

                                <input
                                    type="time"
                                    className="form-control"
                                    name="interview_time"
                                    value={formData.interview_time}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                        </div>

                        <div className="mb-3">

                            <label>Interview Mode</label>

                            <select
                                className="form-select"
                                name="interview_mode"
                                value={formData.interview_mode}
                                onChange={handleChange}
                            >

                                <option value="Online">
                                    Online
                                </option>

                                <option value="Offline">
                                    Offline
                                </option>

                            </select>

                        </div>

                        <div className="mb-3">

                            <label>

                                Meeting Link / Location

                            </label>

                            <input
                                type="text"
                                className="form-control"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="mb-3">

                            <label>Interviewer Name</label>

                            <input
                                type="text"
                                className="form-control"
                                name="interviewer_name"
                                value={formData.interviewer_name}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label>Status</label>

                                <select
                                    className="form-select"
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                >

                                    <option value="Scheduled">
                                        Scheduled
                                    </option>

                                    <option value="Completed">
                                        Completed
                                    </option>

                                    <option value="Cancelled">
                                        Cancelled
                                    </option>

                                    <option value="Rescheduled">
                                        Rescheduled
                                    </option>

                                </select>

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Result</label>

                                <select
                                    className="form-select"
                                    name="result"
                                    value={formData.result}
                                    onChange={handleChange}
                                >

                                    <option value="Pending">
                                        Pending
                                    </option>

                                    <option value="Selected">
                                        Selected
                                    </option>

                                    <option value="Rejected">
                                        Rejected
                                    </option>

                                </select>

                            </div>

                        </div>

                        <div className="mb-4">

                            <label>Remarks</label>

                            <textarea
                                className="form-control"
                                rows="4"
                                name="remarks"
                                value={formData.remarks}
                                onChange={handleChange}
                            />

                        </div>

                        <button
                            className="btn btn-success me-2"
                            type="submit"
                        >

                            Schedule Interview

                        </button>

                        <button
                            className="btn btn-secondary"
                            type="button"
                            onClick={() =>
                                navigate("/admin/interviews")
                            }
                        >

                            Cancel

                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default CreateInterview;