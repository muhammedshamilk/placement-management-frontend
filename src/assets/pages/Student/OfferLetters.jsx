import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
    getMyOffers,
    acceptOffer,
    declineOffer,
} from "../../../services/offerService";

function OfferLetters() {

    const [offers, setOffers] = useState([]);

    useEffect(() => {

        loadOffers();

    }, []);

    const loadOffers = async () => {

        try {

            const data = await getMyOffers();

            setOffers(data);

        }

        catch (error) {

            console.log(error);

        }

    };

    const handleAccept = async (id) => {

    try {

        await acceptOffer(id);

        toast.success("Offer accepted successfully!");

        loadOffers();

    }

    catch (error) {

        console.log(error);

        toast.error("Failed to accept offer.");

    }

};

    const handleDecline = async (id) => {

    try {

        await declineOffer(id);

        toast.success("Offer declined successfully!");

        loadOffers();

    }

    catch (error) {

        console.log(error);

        toast.error("Failed to decline offer.");

    }

};
    return (

        <div className="container-fluid">

            <div className="mb-4">

                <h2 className="fw-bold">

                    My Offer Letters

                </h2>

                <p className="text-muted">

                    View and manage your received offer letters.

                </p>

            </div>

            {offers.length === 0 ? (

                <div className="card shadow border-0 rounded-4">

                    <div className="card-body text-center py-5">

                        <h5>

                            No Offer Letters Available

                        </h5>

                    </div>

                </div>

            ) : (

                <div className="row">

                    {offers.map((offer) => (

                        <div
                            className="col-lg-6 mb-4"
                            key={offer.id}
                        >

                            <div className="card shadow border-0 rounded-4 h-100">

                                <div className="card-body">

                                    <div className="d-flex justify-content-between">

                                        <div>

                                            <h4 className="fw-bold">

                                                {offer.job_title}

                                            </h4>

                                            <p className="text-muted">

                                                {offer.company_name}

                                            </p>

                                        </div>

                                        <span
                                            className={`badge fs-6 ${
                                                offer.status === "accepted"
                                                    ? "bg-success"
                                                    : offer.status === "declined"
                                                    ? "bg-danger"
                                                    : "bg-warning text-dark"
                                            }`}
                                        >

                                            {offer.status.toUpperCase()}

                                        </span>

                                    </div>

                                    <hr />

                                    <p>

                                        <strong>Offer Date :</strong>

                                        {" "}

                                        {offer.offer_date}

                                    </p>

                                    <p>

                                        <strong>Joining Date :</strong>

                                        {" "}

                                        {offer.joining_date}

                                    </p>

                                    <div className="d-flex flex-wrap gap-2 mt-4">

                                        <a
                                            href={offer.offer_letter}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="btn btn-dark"
                                        >

                                            Download Offer Letter

                                        </a>

                                        {offer.status === "sent" && (

                                            <>

                                                <button
                                                    className="btn btn-success"
                                                    onClick={() =>
                                                        handleAccept(
                                                            offer.id
                                                        )
                                                    }
                                                >

                                                    Accept

                                                </button>

                                                <button
                                                    className="btn btn-danger"
                                                    onClick={() =>
                                                        handleDecline(
                                                            offer.id
                                                        )
                                                    }
                                                >

                                                    Decline

                                                </button>

                                            </>

                                        )}

                                    </div>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}

export default OfferLetters;