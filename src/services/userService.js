import axios from "axios";

const API = "http://127.0.0.1:8000/api/accounts";

const auth = () => ({
    headers: {
        Authorization: `Bearer ${localStorage.getItem("access")}`
    }
});

export const registerUser = async (data) => {
    const response = await axios.post(
        `${API}/register/`,
        data,
        auth()
    );

    return response.data;
};

export const getUsers = async () => {

    const response = await axios.get(
        `${API}/users/`,
        auth()
    );

    return response.data;
};

export const deleteUser = async (id) => {

    return axios.delete(
        `${API}/users/delete/${id}/`,
        auth()
    );

};