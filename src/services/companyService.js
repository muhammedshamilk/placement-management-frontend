import axios from "axios";

const API = "http://127.0.0.1:8000/api/companies";

const auth = () => ({
    headers: {
        Authorization: `Bearer ${localStorage.getItem("access")}`,
    },
});

export const getCompanies = async () => {
    const response = await axios.get(`${API}/`, auth());
    return response.data;
};

export const getCompany = async (id) => {
    const response = await axios.get(`${API}/${id}/`, auth());
    return response.data;
};

export const createCompany = async (data) => {
    return axios.post(`${API}/create/`, data, auth());
};

export const updateCompany = async (id, data) => {
    return axios.put(`${API}/update/${id}/`, data, auth());
};

export const deleteCompany = async (id) => {
    return axios.delete(`${API}/delete/${id}/`, auth());
};

// Recruiter - Create Company
export const createMyCompany = async (data) => {

    const response = await axios.post(
        `${API}/create/`,
        data,
        auth()
    );

    return response.data;
};

// Recruiter - View My Company
export const getMyCompany = async () => {

    const response = await axios.get(
        `${API}/my-company/`,
        auth()
    );

    return response.data;
};

// Recruiter - Update My Company
export const updateMyCompany = async (data) => {

    const response = await axios.put(

        `${API}/my-company/update/`,

        data,

        {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("access")}`,
                "Content-Type": "multipart/form-data",
            },
        }

    );

    return response.data;

};