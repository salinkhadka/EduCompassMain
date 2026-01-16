import axios from "./api";

export const getCoursesByUniversityApi = (universityId) =>
  axios.get(`courses/university/${universityId}`);

export const getCoursebyId = (id) =>
  axios.get(`courses/${id}`);

export const searchCoursesApi = (params) =>
  axios.get("courses/search", { params });

// ADMIN
export const createCourseApi = (data) =>
  axios.post("courses/create", data);

export const updateCourseApi = (id, data) =>
  axios.put(`courses/update/${id}`, data);

export const deleteCourseApi = (id) =>
  axios.delete(`courses/delete/${id}`);
