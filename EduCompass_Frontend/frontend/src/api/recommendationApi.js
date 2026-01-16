import axios from "./api";

// User-based recommendations (JWT required)
export const getRecommendedUniversitiesApi = () =>
  axios.get("/recommendations/universities");

export const getRecommendedScholarshipsApi = () =>
  axios.get("/recommendations/scholarships");

export const getRecommendedCoursesApi = () =>
  axios.get("/recommendations/courses");
