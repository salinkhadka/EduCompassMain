import {
  getRecommendedUniversitiesApi,
  getRecommendedScholarshipsApi,
  getRecommendedCoursesApi,
} from "../api/recommendationApi";

export const getRecommendedUniversitiesService = async () =>
  (await getRecommendedUniversitiesApi()).data;

export const getRecommendedScholarshipsService = async () =>
  (await getRecommendedScholarshipsApi()).data;

export const getRecommendedCoursesService = async () =>
  (await getRecommendedCoursesApi()).data;
