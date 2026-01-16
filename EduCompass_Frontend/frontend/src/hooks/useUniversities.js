import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAllUniversitiesService,
  getUniversityByIdService,
  searchUniversitiesService,
  getSimilarUniversitiesService,
  createUniversityService,
  updateUniversityService,
  deleteUniversityService,
} from "../services/universityService";

// =====================
// PUBLIC QUERIES
// =====================

export const useUniversities = (params) =>
  useQuery({
    queryKey: ["universities", params],
    queryFn: () => getAllUniversitiesService(params),
    keepPreviousData: true,
  });

export const useUniversity = (id) =>
  useQuery({
    queryKey: ["university", id],
    queryFn: () => getUniversityByIdService(id),
    enabled: !!id,
  });

export const useSearchUniversities = (params) =>
  useQuery({
    queryKey: ["university-search", params],
    queryFn: () => searchUniversitiesService(params),
    keepPreviousData: true,
  });

export const useSimilarUniversities = (id) =>
  useQuery({
    queryKey: ["similar-universities", id],
    queryFn: () => getSimilarUniversitiesService(id),
    enabled: !!id,
  });

// =====================
// ADMIN MUTATIONS
// =====================

export const useCreateUniversity = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createUniversityService,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["universities"] });
    },
  });
};

export const useUpdateUniversity = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateUniversityService,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["universities"] });
      queryClient.invalidateQueries({
        queryKey: ["university", variables.id],
      });
    },
  });
};

export const useDeleteUniversity = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteUniversityService,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["universities"] });
    },
  });
};
