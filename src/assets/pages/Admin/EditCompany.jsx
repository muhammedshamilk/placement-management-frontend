import axios from "axios";

const API = "http://127.0.0.1:8000/api/companies";

const auth = () => ({
    headers: {
        Authorization: `Bearer ${localStorage.getItem("access")}`
    }
});

export const getCompanies = async () => {

    const response = await axios.get(
        `${API}/`,
        auth()
    );

    return response.data;
};

export const deleteCompany = async (id) => {

    return axios.delete(
        `${API}/delete/${id}/`,
        auth()
    );

};

export const createCompany = async (data) => {

    return axios.post(
        `${API}/create/`,
        data,
        auth()
    );

};

export const updateCompany = async (id, data) => {

    return axios.put(
        `${API}/update/${id}/`,
        data,
        auth()
    );

};

export const getCompany = async (id) => {

    const response = await axios.get(
        `${API}/${id}/`,
        auth()
    );

    return response.data;
};