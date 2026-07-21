import { useEffect, useState } from "react";

import { getOffers } from "../../../services/offerService";

function OfferLetters() {

    const [offers, setOffers] = useState([]);

    useEffect(() => {

        loadOffers();

    }, []);

    const loadOffers = async () => {

        try {

            const data = await getOffers();

            console.log(data);

            setOffers(data);

        }

        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="container-fluid">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="fw-bold">

                        Offer Letters

                    </h2>

                    <p className="text-muted">

                        View all uploaded offer letters.

                    </p>

                </div>

            </div>

            {offers.length === 0 ? (

                <div className="card shadow border-0 rounded-4">

                    <div className="card-body text-center py-5">

                        <h5>No Offer Letters Found</h5>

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

                                                {offer.student_name}

                                            </h4>

                                            <p className="text-muted">

                                                {offer.job_title}

                                            </p>

                                            <small>

                                                {offer.company_name}

                                            </small>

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

                                    <div className="text-end">

                                        <a
                                            href={offer.offer_letter}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="btn btn-dark"
                                        >

                                            Download PDF

                                        </a>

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