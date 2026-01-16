import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  saveUniversityService,
  getSavedUniversitiesService,
  removeSavedUniversityService,
  saveScholarshipService,
  getSavedScholarshipsService,
  removeSavedScholarshipService,
} from "../services/savedService";

// ====================
// UNIVERSITIES
// ====================
export const useSavedUniversities = (options = {}) =>
  useQuery({
    queryKey: ["savedUniversities"],
    queryFn: getSavedUniversitiesService,
    retry: 1,
    ...options,
  });

export const useSaveUniversity = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveUniversityService,
    onSuccess: () => {
      queryClient.invalidateQueries(["savedUniversities"]);
    },
    onError: (error) => {
      console.error(
        "Save university failed:",
        error?.response?.data || error?.message
      );
      throw error;
    },
  });
};

export const useRemoveSavedUniversity = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeSavedUniversityService,
    onSuccess: () => {
      queryClient.invalidateQueries(["savedUniversities"]);
    },
    onError: (error) => {
      console.error(
        "Remove saved university failed:",
        error?.response?.data || error?.message
      );
      throw error;
    },
  });
};

// ====================
// SCHOLARSHIPS
// ====================
export const useSavedScholarships = (options = {}) =>
  useQuery({
    queryKey: ["savedScholarships"],
    queryFn: getSavedScholarshipsService,
    retry: 1,
    ...options,
  });

export const useSaveScholarship = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveScholarshipService,
    onSuccess: () => {
      queryClient.invalidateQueries(["savedScholarships"]);
    },
    onError: (error) => {
      console.error(
        "Save scholarship failed:",
        error?.response?.data || error?.message
      );
      throw error;
    },
  });
};

export const useRemoveSavedScholarship = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeSavedScholarshipService,
    onSuccess: () => {
      queryClient.invalidateQueries(["savedScholarships"]);
    },
    onError: (error) => {
      console.error(
        "Remove saved scholarship failed:",
        error?.response?.data || error?.message
      );
      throw error;
    },
  });
};
