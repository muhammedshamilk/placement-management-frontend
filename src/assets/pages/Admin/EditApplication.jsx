import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
    getApplication,
    updateApplication,
} from "../../../services/applicationService";

function EditApplication() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        student_name: "",

        company_name: "",

        job_title: "",

        status: "",

        remarks: "",

    });

    useEffect(() => {

        loadApplication();

    }, []);

    const loadApplication = async () => {

        try {

            const data = await getApplication(id);

            setFormData(data);

        }

        catch (err) {

            console.log(err);

        }

    };

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await updateApplication(id, {

                status: formData.status,

                remarks: formData.remarks,

            });

            toast.success("Update Application successfully!");

            navigate("/admin/applications");

        }

        catch (err) {

            console.log(err);

            toast.error("Update Failed");

        }

    };

    return (

        <div className="container">

            <div className="card shadow">

                <div className="card-header">

                    <h3>Edit Application</h3>

                </div>

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">

                            <label>Student</label>

                            <input
                                type="text"
                                className="form-control"
                                value={formData.student_name}
                                readOnly
                            />

                        </div>

                        <div className="mb-3">

                            <label>Company</label>

                            <input
                                type="text"
                                className="form-control"
                                value={formData.company_name}
                                readOnly
                            />

                        </div>

                        <div className="mb-3">

                            <label>Job</label>

                            <input
                                type="text"
                                className="form-control"
                                value={formData.job_title}
                                readOnly
                            />

                        </div>

                        <div className="mb-3">

                            <label>Status</label>

                            <select
                                className="form-select"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                            >

                                <option value="Pending">Pending</option>

                                <option value="Under Review">
                                    Under Review
                                </option>

                                <option value="Shortlisted">
                                    Shortlisted
                                </option>

                                <option value="Interview">
                                    Interview
                                </option>

                                <option value="Selected">
                                    Selected
                                </option>

                                <option value="Rejected">
                                    Rejected
                                </option>

                            </select>

                        </div>

                        <div className="mb-4">

                            <label>Remarks</label>

                            <textarea
                                rows="4"
                                className="form-control"
                                name="remarks"
                                value={formData.remarks}
                                onChange={handleChange}
                            />

                        </div>

                        <button
                            className="btn btn-success me-2"
                            type="submit"
                        >

                            Update

                        </button>

                        <button
                            className="btn btn-secondary"
                            type="button"
                            onClick={() =>
                                navigate("/admin/applications")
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

export default EditApplication;