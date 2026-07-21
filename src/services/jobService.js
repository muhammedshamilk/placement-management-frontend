import axios from "axios";

const API = "http://127.0.0.1:8000/api/jobs";

const auth = () => ({
    headers: {
        Authorization: `Bearer ${localStorage.getItem("access")}`,
    },
});

// =========================
// Get All Jobs
// =========================
export const getJobs = async () => {
    const response = await axios.get(`${API}/`, auth());
    return response.data;
};

// =========================
// Get Single Job
// =========================
export const getJob = async (id) => {
    const response = await axios.get(`${API}/${id}/`, auth());
    return response.data;
};

// =========================
// Create Job (Admin/Recruiter)
// =========================
export const createJob = async (data) => {
    const response = await axios.post(`${API}/create/`, data, auth());
    return response.data;
};

// =========================
// Update Job (Admin/Recruiter)
// =========================
export const updateJob = async (id, data) => {
    const response = await axios.put(`${API}/update/${id}/`, data, auth());
    return response.data;
};

// =========================
// Delete Job (Admin/Recruiter)
// =========================
export const deleteJob = async (id) => {
    return axios.delete(`${API}/delete/${id}/`, auth());
};

export const getJobMatch = async (id) => {

    const response = await axios.get(

        `http://127.0.0.1:8000/api/jobs/${id}/match/`,

        {
            headers: {

                Authorization: `Bearer ${localStorage.getItem("access")}`

            }

        }

    );

    return response.data;

};