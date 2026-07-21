import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { createOffer } from "../../../services/offerService";

function CreateOffer() {

    const { applicationId } = useParams();

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        application: applicationId,

        offer_letter: null,

        offer_date: "",

        joining_date: "",

    });

    const handleChange = (e) => {

        const { name, value, files } = e.target;

        setFormData({

            ...formData,

            [name]: files ? files[0] : value,

        });

    };

    const handleSubmit = async (e) => {

    e.preventDefault();

    try {

        const data = new FormData();

        data.append("application", formData.application);

        data.append("offer_letter", formData.offer_letter);

        data.append("offer_date", formData.offer_date);

        data.append("joining_date", formData.joining_date);

        await createOffer(data);

        toast.success("Offer letter uploaded successfully!");

        navigate("/recruiter/offers");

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

            toast.error("Failed to upload offer letter.");

        }

    }

};

    return (

        <div className="container-fluid">

            <div className="card shadow border-0 rounded-4">

                <div className="card-body p-4">

                    <h2 className="fw-bold mb-4">

                        Upload Offer Letter

                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">

                            <label className="form-label">

                                Offer Letter (PDF)

                            </label>

                            <input
                                type="file"
                                name="offer_letter"
                                accept=".pdf"
                                className="form-control"
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="mb-3">

                            <label className="form-label">

                                Offer Date

                            </label>

                            <input
                                type="date"
                                name="offer_date"
                                className="form-control"
                                value={formData.offer_date}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="mb-4">

                            <label className="form-label">

                                Joining Date

                            </label>

                            <input
                                type="date"
                                name="joining_date"
                                className="form-control"
                                value={formData.joining_date}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <button
                            className="btn btn-dark"
                            type="submit"
                        >

                            Upload Offer Letter

                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default CreateOffer;