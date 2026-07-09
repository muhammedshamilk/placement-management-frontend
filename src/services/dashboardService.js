import axios from "axios";

const API = "http://127.0.0.1:8000/api/dashboard";

export const getAdminDashboard = async () => {
    const token = localStorage.getItem("access");

    const response = await axios.get(
        `${API}/admin/`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};