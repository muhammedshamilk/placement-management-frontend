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

// ================= STUDENT PROFILE =================

export const getMyProfile = async () => {

    const response = await axios.get(
        `${API}/my-profile/`,
        auth()
    );

    return response.data;
};

export const updateMyProfile = async (data) => {

    const response = await axios.put(

        `${API}/my-profile/update/`,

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
// =========================
// Recruiter - View Student Profile
// =========================

export const getRecruiterStudent = async (id) => {

    const response = await axios.get(
        `${API}/recruiter/${id}/`,
        auth()
    );

    return response.data;

};




export const getOfficerStudents = async () => {

    const response = await axios.get(
        "http://127.0.0.1:8000/api/students/",
        auth()
    );

    return response.data;

};

export const getOfficerStudent = async (id) => {

    const response = await axios.get(
        `http://127.0.0.1:8000/api/students/${id}/`,
        auth()
    );

    return response.data;

};