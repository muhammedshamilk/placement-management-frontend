import { useEffect, useState } from "react";

import {
    getNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
} from "../../../services/notificationService";

function Notifications() {

    const [notifications, setNotifications] = useState([]);

    useEffect(() => {

        loadNotifications();

    }, []);

    const loadNotifications = async () => {

        try {

            const data = await getNotifications();

            setNotifications(data);

        }

        catch (error) {

            console.log(error);

        }

    };

    const handleRead = async (id) => {

        try {

            await markAsRead(id);

            loadNotifications();

        }

        catch (error) {

            console.log(error);

        }

    };

    const handleReadAll = async () => {

        try {

            await markAllAsRead();

            loadNotifications();

        }

        catch (error) {

            console.log(error);

        }

    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this notification?")) return;

        try {

            await deleteNotification(id);

            loadNotifications();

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

                        Notifications

                    </h2>

                    <p className="text-muted">

                        Stay updated with your latest activities.

                    </p>

                </div>

                <button
                    className="btn btn-dark"
                    onClick={handleReadAll}
                >

                    Mark All Read

                </button>

            </div>

            {notifications.length === 0 ? (

                <div className="card shadow border-0 rounded-4">

                    <div className="card-body text-center py-5">

                        <h5>

                            No Notifications

                        </h5>

                    </div>

                </div>

            ) : (

                notifications.map((notification) => (

                    <div
                        key={notification.id}
                        className="card shadow-sm border-0 rounded-4 mb-3"
                    >

                        <div className="card-body">

                            <div className="d-flex justify-content-between">

                                <div>

                                    <h5 className="fw-bold mb-1">

                                        {notification.title}

                                    </h5>

                                    <p className="text-muted mb-2">

                                        {notification.message}

                                    </p>

                                    <small className="text-secondary">

                                        {new Date(
                                            notification.created_at
                                        ).toLocaleString("en-GB")}

                                    </small>

                                </div>

                                <div className="text-end">

                                    <span
                                        className={`badge mb-3 ${
                                            notification.is_read
                                                ? "bg-success"
                                                : "bg-warning text-dark"
                                        }`}
                                    >

                                        {notification.is_read
                                            ? "Read"
                                            : "Unread"}

                                    </span>

                                    <br />

                                    {!notification.is_read && (

                                        <button
                                            className="btn btn-sm btn-outline-dark me-2"
                                            onClick={() =>
                                                handleRead(notification.id)
                                            }
                                        >

                                            Mark Read

                                        </button>

                                    )}

                                    <button
                                        className="btn btn-sm btn-outline-danger"
                                        onClick={() =>
                                            handleDelete(notification.id)
                                        }
                                    >

                                        Delete

                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                ))

            )}

        </div>

    );

}

export default Notifications;