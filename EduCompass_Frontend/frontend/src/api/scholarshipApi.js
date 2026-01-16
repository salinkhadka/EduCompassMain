import axios from "./api";

/* ======================
   PUBLIC APIS
====================== */

// Get all scholarships (supports pagination/filter params)
export const getAllScholarshipsApi = (params) =>
  axios.get("scholarships/getAll", { params });

// Get scholarship by ID
export const getScholarshipByIdApi = (id) =>
  axios.get(`scholarships/get/${id}`);

// Search + filter + sort + pagination
export const searchScholarshipsApi = (params) =>
  axios.get("scholarships/search", { params });

// Get scholarships by university
export const getScholarshipsByUniversityApi = (id) =>
  axios.get(`scholarships/university/${id}`);

// Get scholarships by course
export const getScholarshipsByCourseApi = (id) =>
  axios.get(`scholarships/course/${id}`);

// Get upcoming deadlines (supports optional params like limit, fromDate)
export const getUpcomingDeadlinesApi = (params) =>
  axios.get("scholarships/upcoming-deadlines", { params });

/* ======================
   ADMIN APIS
====================== */

export const createScholarshipApi = (data) =>
  axios.post("scholarships/create", data, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const updateScholarshipApi = (id, data) =>
  axios.put(`scholarships/update/${id}`, data, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const deleteScholarshipApi = (id) =>
  axios.delete(`scholarships/delete/${id}`);
