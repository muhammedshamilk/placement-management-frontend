import axios from "axios";

const API = "http://127.0.0.1:8000/api/offers";

const auth = () => ({
    headers: {
        Authorization: `Bearer ${localStorage.getItem("access")}`,
    },
});

// Recruiter
export const getOffers = async () => {
    const response = await axios.get(`${API}/`, auth());
    return response.data;
};

export const createOffer = async (formData) => {
    const response = await axios.post(
        `${API}/create/`,
        formData,
        {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("access")}`,
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;
};

// Student
export const getMyOffers = async () => {
    const response = await axios.get(
        `${API}/my-offers/`,
        auth()
    );

    return response.data;
};

export const acceptOffer = async (id) => {
    const response = await axios.patch(
        `${API}/accept/${id}/`,
        {},
        auth()
    );

    return response.data;
};

export const declineOffer = async (id) => {
    const response = await axios.patch(
        `${API}/decline/${id}/`,
        {},
        auth()
    );

    return response.data;
};