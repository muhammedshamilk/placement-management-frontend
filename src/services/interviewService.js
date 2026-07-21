import axios from "axios";

const API = "http://127.0.0.1:8000/api/interviews";

const auth = () => ({
    headers: {
        Authorization: `Bearer ${localStorage.getItem("access")}`,
    },
});

export const getInterviews = async () => {
    const response = await axios.get(`${API}/`, auth());
    return response.data;
};

export const getInterview = async (id) => {
    const response = await axios.get(`${API}/${id}/`, auth());
    return response.data;
};

export const createInterview = async (data) => {
    const response = await axios.post(
        `${API}/create/`,
        data,
        auth()
    );

    return response.data;
};

export const updateInterview = async (id, data) => {
    const response = await axios.put(
        `${API}/update/${id}/`,
        data,
        auth()
    );

    return response.data;
};

export const deleteInterview = async (id) => {
    return axios.delete(
        `${API}/delete/${id}/`,
        auth()
    );
};

export const updateInterviewResult = async (id, data) => {

    const response = await axios.patch(
        `${API}/result/${id}/`,
        data,
        auth()
    );

    return response.data;

};
export const getMyInterviews = async () => {

    const response = await axios.get(

        `${API}/my-interviews/`,

        auth()

    );

    return response.data;

};