// savedApi.js - FIXED
import axios from "./api";

// ====================
// UNIVERSITIES API
// ====================
export const saveUniversityApi = (universityId) =>
  axios.post("/users/save-university", { universityId });

export const getSavedUniversitiesApi = () =>
  axios.get("/users/saved-universities");

export const removeSavedUniversityApi = (universityId) =>
  axios.delete(`/users/save-university/${universityId}`);

// ====================
// SCHOLARSHIPS API - FIXED
// ====================
// ✅ FIXED: Now accepts full scholarship object with all required fields
export const saveScholarshipApi = (scholarshipData) =>
  axios.post("/users/save-scholarship", scholarshipData);

export const getSavedScholarshipsApi = () =>
  axios.get("/users/saved-scholarships");

// ✅ FIXED: Changed endpoint to match backend route
export const removeSavedScholarshipApi = (scholarshipId) =>
  axios.delete(`/users/remove-scholarship/${scholarshipId}`);