import {
  getAllUniversitiesApi,
  getUniversityByIdApi,
  searchUniversitiesApi,
  getSimilarUniversitiesApi,
  createUniversityApi,
  updateUniversityApi,
  deleteUniversityApi,
} from "../api/universityApi";

// =====================
// PUBLIC SERVICES
// =====================
export const getAllUniversitiesService = async (params) => {
  const res = await getAllUniversitiesApi(params);
  return res.data;
};

export const getUniversityByIdService = async (id) => {
  const res = await getUniversityByIdApi(id);
  return res.data;
};

export const searchUniversitiesService = async (params) => {
  const res = await searchUniversitiesApi(params);
  return res.data;
};

export const getSimilarUniversitiesService = async (id) => {
  const res = await getSimilarUniversitiesApi(id);
  return res.data;
};

// =====================
// ADMIN SERVICES
// =====================
export const createUniversityService = async (formData) => {
  const res = await createUniversityApi(formData);
  return res.data;
};

export const updateUniversityService = async ({ id, formData }) => {
  const res = await updateUniversityApi(id, formData);
  return res.data;
};

export const deleteUniversityService = async (id) => {
  const res = await deleteUniversityApi(id);
  return res.data;
};