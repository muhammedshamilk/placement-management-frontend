import axios from "axios";

const API = "http://127.0.0.1:8000/api/students";

const auth = () => ({
    headers: {
        Authorization: `Bearer ${localStorage.getItem("access")}`
    }
});

export const getStudents = async () => {

    const response = await axios.get(
        `${API}/`,
        auth()
    );

    return response.data;
};

export const deleteStudent = async (id) => {

    return axios.delete(
        `${API}/delete/${id}/`,
        auth()
    );

};

export const getStudent = async (id) => {

    const response = await axios.get(
        `${API}/${id}/`,
        auth()
    );

    return response.data;
};