import api from "./api";

// Login
export const loginUser = async (username, password) => {
  const response = await api.post("accounts/login/", {
    username,
    password,
  });

  return response.data;
};

// Get Logged-in User
export const getProfile = async (token) => {
  const response = await api.get("accounts/profile/", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Logout
export const logoutUser = () => {
  localStorage.removeItem("access");
  localStorage.removeItem("refresh");
  localStorage.removeItem("user");
};