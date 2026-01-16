import { useMutation } from "@tanstack/react-query";
import { resetPasswordService } from "../services/userService";

export const useResetPassword = () => {
  return useMutation({
    mutationFn: ({ token, newPassword }) => resetPasswordService(token, newPassword),
    mutationKey: ["reset_password_key"],
    onSuccess: (data) => {
      console.log("Password reset response:", data);
    },
    onError: (err) => {
      console.error("Password reset error:", err);
    },
  });
};