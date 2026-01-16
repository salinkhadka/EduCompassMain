import { useQuery, useMutation } from "@tanstack/react-query";
import {
  getCoursesByUniversityService,
  searchCoursesService,
  createCourseService,
  updateCourseService,
  deleteCourseService,
  getCourseByIdService
} from "../services/courseService";

export const useCoursesByUniversity = (universityId) =>
  useQuery({
    queryKey: ["courses", universityId],
    queryFn: () => getCoursesByUniversityService(universityId),
    enabled: !!universityId,
  });
export const useCourseById = (id) =>
  useQuery({
    queryKey: ["course", id],
    queryFn: () => getCourseByIdService(id),
    enabled: !!id,
  });
export const useSearchCourses = (filters) =>
  useQuery({
    queryKey: ["course-search", filters],
    queryFn: () => searchCoursesService(filters),
    enabled: !!filters,
  });
export const useCourseByIdService = (id) =>
  useQuery({
    queryKey: ["course", id],
    queryFn: () => getCourseByIdService(id),
    enabled: !!id,
  });

// ADMIN
export const useCreateCourse = () =>
  useMutation({ mutationFn: createCourseService });

export const useUpdateCourse = () =>
  useMutation({ mutationFn: updateCourseService });

export const useDeleteCourse = () =>
  useMutation({ mutationFn: deleteCourseService });
