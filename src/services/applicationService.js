import axios from "axios";

const API = "http://127.0.0.1:8000/api/applications";

const auth = () => ({
    headers: {
        Authorization: `Bearer ${localStorage.getItem("access")}`,
    },
});

export const getApplications = async () => {
    const response = await axios.get(`${API}/`, auth());
    return response.data;
};

export const getApplication = async (id) => {
    const response = await axios.get(`${API}/${id}/`, auth());
    return response.data;
};

export const updateApplication = async (id, data) => {
    const response = await axios.put(
        `${API}/update/${id}/`,
        data,
        auth()
    );

    return response.data;
};

export const deleteApplication = async (id) => {
    return axios.delete(
        `${API}/delete/${id}/`,
        auth()
    );
};

// =========================
// Student Apply Job
// =========================
export const applyJob = async (formData) => {

    const response = await axios.post(
        `${API}/apply/`,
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
// =========================
// Student My Applications
// =========================
export const getMyApplications = async () => {
    const response = await axios.get(
        `${API}/my-applications/`,
        auth()
    );

    return response.data;
};

// =========================
// Check if Student Already Applied
// =========================
export const checkApplication = async (jobId) => {

    const response = await axios.get(
        `${API}/check/${jobId}/`,
        auth()
    );

    return response.data;
};

// =========================
// Recruiter - Applications by Job
// =========================

export const getJobApplications = async (jobId) => {

    const response = await axios.get(
        `${API}/job/${jobId}/`,
        auth()
    );

    return response.data;

};

// =========================
// Recruiter - Update Application Status
// =========================

export const updateApplicationStatus = async (id, status) => {

    const response = await axios.patch(
    `${API}/update/${id}/`,
    {
        status,
    },
    auth()
);

    return response.data;

};