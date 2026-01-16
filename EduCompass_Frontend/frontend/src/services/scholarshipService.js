import {
  getAllScholarshipsApi,
  getScholarshipByIdApi,
  searchScholarshipsApi,
  getScholarshipsByUniversityApi,
  getScholarshipsByCourseApi,
  getUpcomingDeadlinesApi,
  createScholarshipApi,
  updateScholarshipApi,
  deleteScholarshipApi,
} from "../api/scholarshipApi";

/* ======================
   PUBLIC SERVICES
====================== */

export const getAllScholarshipsService = async (params) => {
  const res = await getAllScholarshipsApi(params);
  return res.data;
};

export const getScholarshipByIdService = async (id) => {
  const res = await getScholarshipByIdApi(id);
  return res.data;
};

/**
 * 🔍 Search + Filter + Sort + Pagination
 * Supported params:
 * q, country, courseLevel, courseField, provider,
 * minAmount, maxAmount, fromDate, toDate,
 * universityId, sort, page, limit
 */
export const searchScholarshipsService = async (params) => {
  const res = await searchScholarshipsApi(params);
  return res.data;
};

export const getScholarshipsByUniversityService = async (id) => {
  const res = await getScholarshipsByUniversityApi(id);
  return res.data;
};

export const getScholarshipsByCourseService = async (id) => {
  const res = await getScholarshipsByCourseApi(id);
  return res.data;
};

export const getUpcomingDeadlinesService = async (params) => {
  const res = await getUpcomingDeadlinesApi(params);
  return res.data;
};

/* ======================
   ADMIN SERVICES
====================== */

export const createScholarshipService = async (formData) => {
  const res = await createScholarshipApi(formData);
  return res.data;
};

export const updateScholarshipService = async ({ id, formData }) => {
  const res = await updateScholarshipApi(id, formData);
  return res.data;
};

export const deleteScholarshipService = async (id) => {
  const res = await deleteScholarshipApi(id);
  return res.data;
};
