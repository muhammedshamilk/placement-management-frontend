import axios from "axios";

const API = "http://127.0.0.1:8000/api/notifications";

const auth = () => ({
    headers: {
        Authorization: `Bearer ${localStorage.getItem("access")}`,
    },
});

export const getNotifications = async () => {

    const response = await axios.get(
        `${API}/`,
        auth()
    );

    return response.data;

};

export const markAsRead = async (id) => {

    const response = await axios.patch(
        `${API}/read/${id}/`,
        {},
        auth()
    );

    return response.data;

};

export const markAllAsRead = async () => {

    const response = await axios.patch(
        `${API}/read-all/`,
        {},
        auth()
    );

    return response.data;

};

export const deleteNotification = async (id) => {

    return axios.delete(
        `${API}/delete/${id}/`,
        auth()
    );

};
export const getUnreadNotifications = async () => {

    const response = await axios.get(
        `${API}/`,
        auth()
    );

    return response.data.filter(
        (notification) => !notification.is_read
    );

};