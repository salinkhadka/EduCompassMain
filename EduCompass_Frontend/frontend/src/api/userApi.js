import axios from "./api";

// --------------------
// PROFILE
// --------------------
export const getProfileApi = () => {
  return axios.get("users/me");
};

export const updateProfileApi = (data) => {
  // Check if data is FormData (for photo upload) or regular object
  const config = data instanceof FormData ? {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  } : {};
  
  return axios.put("users/update", data, config);
};

// --------------------
// PASSWORD MANAGEMENT
// --------------------
export const changePasswordApi = (data) => {
  return axios.post("users/change-password", data);
};

export const forgotPasswordApi = (email) => {
  return axios.post("users/forgot-password", { email });
};

export const verifyResetTokenApi = (token) => {
  return axios.get(`users/verify-reset-token/${token}`);
};

export const resetPasswordApi = (token, newPassword) => {
  return axios.post("users/reset-password", { token, newPassword });
};

// --------------------
// RECENT SEARCHES
// --------------------
export const getRecentSearchesApi = () => {
  return axios.get("users/recent-searches");
};