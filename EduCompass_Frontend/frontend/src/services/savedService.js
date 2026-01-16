// savedService.js - FIXED
import {
  saveUniversityApi,
  getSavedUniversitiesApi,
  removeSavedUniversityApi,
  saveScholarshipApi,
  getSavedScholarshipsApi,
  removeSavedScholarshipApi,
} from "../api/savedApi";

// ====================
// UNIVERSITIES SERVICES
// ====================
export const saveUniversityService = async (universityId) => {
  const response = await saveUniversityApi(universityId);
  return response.data;
};

export const getSavedUniversitiesService = async () => {
  const response = await getSavedUniversitiesApi();
  return response.data;
};

export const removeSavedUniversityService = async (universityId) => {
  const response = await removeSavedUniversityApi(universityId);
  return response.data;
};

// ====================
// SCHOLARSHIPS SERVICES - FIXED
// ====================
// ✅ FIXED: Now accepts full scholarshipData object instead of just ID
export const saveScholarshipService = async (scholarshipData) => {
  const response = await saveScholarshipApi(scholarshipData);
  return response.data;
};

export const getSavedScholarshipsService = async () => {
  const response = await getSavedScholarshipsApi();
  return response.data;
};

export const removeSavedScholarshipService = async (scholarshipId) => {
  const response = await removeSavedScholarshipApi(scholarshipId);
  return response.data;
};