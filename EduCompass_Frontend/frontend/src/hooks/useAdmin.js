import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

const API_URL = "http://localhost:3000/api/admin";

// Setup axios interceptor for token
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// =====================
// DASHBOARD
// =====================
export const useDashboardStats = () =>
  useQuery({
    queryKey: ["admin-dashboard-stats"],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/dashboard/stats`);
      return data.data;
    },
  });

// =====================
// USER MANAGEMENT
// =====================
export const useAdminUsers = (params) =>
  useQuery({
    queryKey: ["admin-users", params],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/users`, { params });
      return data;
    },
    keepPreviousData: true,
  });

export const useUserDetails = (id) =>
  useQuery({
    queryKey: ["admin-user-details", id],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/users/${id}`);
      return data.data;
    },
    enabled: !!id,
  });

export const useUpdateUserRole = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, role }) => {
      const { data } = await axios.put(`${API_URL}/users/${id}/role`, { role });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    },
  });
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id) => {
      const { data } = await axios.delete(`http://localhost:3000/api/users/admin/delete-user/${id}`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
      queryClient.invalidateQueries({ queryKey: ["admin-dashboard-stats"] });
    },
  });
};

export const useExportUsers = () =>
  useQuery({
    queryKey: ["admin-export-users"],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/users/export`);
      return data.data;
    },
    enabled: false,
  });