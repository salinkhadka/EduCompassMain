import {
  getCoursesByUniversityApi,
  getCoursebyId,
  searchCoursesApi,
  createCourseApi,
  updateCourseApi,
  deleteCourseApi,
} from "../api/courseApi";

// Get courses by university ID
export const getCoursesByUniversityService = async (id) => {
  const res = await getCoursesByUniversityApi(id);
  return res.data;
};

// Get course by ID
export const getCourseByIdService = async (id) => {
  const res = await getCoursebyId(id);
  return res.data;
};

// Search courses with filters
export const searchCoursesService = async (filters) => {
  const res = await searchCoursesApi(filters);
  return res.data;
};

// ADMIN: Create course
export const createCourseService = async (data) => {
  const res = await createCourseApi(data);
  return res.data;
};

// ADMIN: Update course
export const updateCourseService = async ({ id, data }) => {
  const res = await updateCourseApi(id, data);
  return res.data;
};

// ADMIN: Delete course
export const deleteCourseService = async (id) => {
  const res = await deleteCourseApi(id);
  return res.data;
};