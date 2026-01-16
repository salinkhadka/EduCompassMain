import axios from "./api"; // your axios instance with baseURL

// Register user (JSON, no file upload)
export const registerUserApi = (data) =>
  axios.post("users/register", data);

// Login user (JSON)
export const loginUserApi = (data) =>
  axios.post("users/login", data);
export const googleLoginApi = (data) =>
  axios.post("users/google-login", data);


       