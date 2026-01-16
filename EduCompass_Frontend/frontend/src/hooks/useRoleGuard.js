import { useContext } from "react";
import { AuthContext } from "../auth/AuthProvider";

export const useRoleGuard = (allowedRoles = []) => {
  const { user } = useContext(AuthContext);

  if (!user) return false;

  return allowedRoles.includes(user.role);
};
