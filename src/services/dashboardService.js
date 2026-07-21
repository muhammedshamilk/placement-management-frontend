import axios from "axios";

const API = "http://127.0.0.1:8000/api/dashboard";

const auth = () => ({
    headers: {
        Authorization: `Bearer ${localStorage.getItem("access")}`,
    },
});

export const getAdminDashboard = async () => {

    const response = await axios.get(
        `${API}/admin/`,
        auth()
    );

    return response.data;
};

export const getRecentApplications = async () => {

    const response = await axios.get(
        `${API}/recent-applications/`,
        auth()
    );

    return response.data;
};

export const getStudentDashboard = async () => {

    const response = await axios.get(
        `${API}/student/`,
        auth()
    );

    return response.data;
};

// =========================
// Recruiter Dashboard
// =========================

export const getRecruiterDashboard = async () => {

    const response = await axios.get(
        `${API}/recruiter/`,
        auth()
    );

    return response.data;

};

// =========================
// Officer Dashboard
// =========================

export const getOfficerDashboard = async () => {

    const response = await axios.get(
        `${API}/officer/`,
        auth()
    );

    return response.data;

};