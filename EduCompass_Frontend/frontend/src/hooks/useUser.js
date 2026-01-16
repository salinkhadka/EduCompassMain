import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getProfileService,
  updateProfileService,
  changePasswordService,
  forgotPasswordService,
  verifyResetTokenService,
  resetPasswordService,
  getRecentSearchesService,
} from "../services/userService.js";

// --------------------
// Helper for cache invalidation
// --------------------
const useInvalidate = () => {
  const queryClient = useQueryClient();
  return (key) => queryClient.invalidateQueries({ queryKey: key });
};

// --------------------
// PROFILE
// --------------------
export const useProfile = () =>
  useQuery({
    queryKey: ["profile"],
    queryFn: getProfileService,
    staleTime: 5 * 60 * 1000,
  });

export const useUpdateProfile = () => {
  const invalidate = useInvalidate();

  return useMutation({
    mutationFn: updateProfileService,
    onSuccess: () => invalidate(["profile"]),
    onError: (err) => console.error("Update profile failed:", err),
  });
};

// --------------------
// PASSWORD MANAGEMENT
// --------------------
export const useChangePassword = () => {
  return useMutation({
    mutationFn: changePasswordService,
    onError: (err) => console.error("Change password failed:", err),
  });
};

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: forgotPasswordService,
    onError: (err) => console.error("Forgot password failed:", err),
  });
};

export const useVerifyResetToken = (token) => {
  return useQuery({
    queryKey: ["verify-reset-token", token],
    queryFn: () => verifyResetTokenService(token),
    enabled: !!token,
    retry: false,
  });
};

export const useResetPassword = () => {
  return useMutation({
    mutationFn: ({ token, newPassword }) => resetPasswordService(token, newPassword),
    onError: (err) => console.error("Reset password failed:", err),
  });
};

// --------------------
// RECENT SEARCHES
// --------------------
export const useRecentSearches = () =>
  useQuery({
    queryKey: ["recentSearches"],
    queryFn: getRecentSearchesService,
    staleTime: 5 * 60 * 1000,
  });