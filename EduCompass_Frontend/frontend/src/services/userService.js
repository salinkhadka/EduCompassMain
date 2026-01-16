import {
  getProfileApi,
  updateProfileApi,
  changePasswordApi,
  forgotPasswordApi,
  verifyResetTokenApi,
  resetPasswordApi,
  getRecentSearchesApi,
} from "../api/userApi";

// --------------------
// PROFILE
// --------------------
export const getProfileService = async () => {
  const res = await getProfileApi();
  return res.data;
};

export const updateProfileService = async (data) => {
  const res = await updateProfileApi(data);
  return res.data;
};

// --------------------
// PASSWORD MANAGEMENT
// --------------------
export const changePasswordService = async (data) => {
  const res = await changePasswordApi(data);
  return res.data;
};

export const forgotPasswordService = async (email) => {
  const res = await forgotPasswordApi(email);
  return res.data;
};

export const verifyResetTokenService = async (token) => {
  const res = await verifyResetTokenApi(token);
  return res.data;
};

export const resetPasswordService = async (token, newPassword) => {
  const res = await resetPasswordApi(token, newPassword);
  return res.data;
};

// --------------------
// RECENT SEARCHES
// --------------------
export const getRecentSearchesService = async () => {
  const res = await getRecentSearchesApi();
  return res.data;
};