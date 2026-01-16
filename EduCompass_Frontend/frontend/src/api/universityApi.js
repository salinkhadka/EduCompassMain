import axios from "./api";

// =====================
// PUBLIC
// =====================
export const getAllUniversitiesApi = (params) =>
  axios.get("/universities/getAll", { params });

export const getUniversityByIdApi = (id) =>
  axios.get(`/universities/get/${id}`);

export const searchUniversitiesApi = (params) =>
  axios.get("/universities/search", { params });

export const getSimilarUniversitiesApi = (id) =>
  axios.get(`/recommendations/similar/${id}`);

// =====================
// ADMIN
// =====================
export const createUniversityApi = (data) =>
  axios.post("/universities/create", data, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const updateUniversityApi = (id, data) =>
  axios.put(`/universities/update/${id}`, data, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const deleteUniversityApi = (id) =>
  axios.delete(`/universities/delete/${id}`);
