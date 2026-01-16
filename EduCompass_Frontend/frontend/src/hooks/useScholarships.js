import { useQuery, useMutation } from "@tanstack/react-query";
import {
  getAllScholarshipsService,
  getScholarshipByIdService,
  searchScholarshipsService,
  getScholarshipsByUniversityService,
  getScholarshipsByCourseService,
  getUpcomingDeadlinesService,
  createScholarshipService,
  updateScholarshipService,
  deleteScholarshipService,
} from "../services/scholarshipService";

// =========================
// PUBLIC HOOKS
// =========================
export const useScholarships = () =>
  useQuery({
    queryKey: ["scholarships"],
    queryFn: getAllScholarshipsService,
  });

export const useScholarship = (id) =>
  useQuery({
    queryKey: ["scholarship", id],
    queryFn: () => getScholarshipByIdService(id),
    enabled: !!id,
  });

export const useSearchScholarships = (filters) =>
  useQuery({
    queryKey: ["scholarship-search", filters],
    queryFn: () => searchScholarshipsService(filters),
    enabled: !!filters,
  });

export const useScholarshipsByUniversity = (id) =>
  useQuery({
    queryKey: ["scholarships-university", id],
    queryFn: () => getScholarshipsByUniversityService(id),
    enabled: !!id,
  });

export const useScholarshipsByCourse = (courseId) =>
  useQuery({
    queryKey: ["scholarships-course", courseId],
    queryFn: () => getScholarshipsByCourseService(courseId),
    enabled: !!courseId,
  });

export const useUpcomingDeadlines = () =>
  useQuery({
    queryKey: ["scholarships-upcoming"],
    queryFn: getUpcomingDeadlinesService,
  });

// =========================
// ADMIN HOOKS
// =========================
export const useCreateScholarship = () =>
  useMutation({
    mutationFn: createScholarshipService,
  });

export const useUpdateScholarship = () =>
  useMutation({
    mutationFn: updateScholarshipService,
  });

export const useDeleteScholarship = () =>
  useMutation({
    mutationFn: deleteScholarshipService,
  });
