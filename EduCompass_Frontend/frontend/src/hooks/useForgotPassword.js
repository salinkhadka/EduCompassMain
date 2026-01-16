import { useMutation } from "@tanstack/react-query";
import { forgotPasswordService } from "../services/userService";

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: forgotPasswordService,
    mutationKey: ["forgot_password_key"],
    onSuccess: (data) => {
      console.log("Forgot password response:", data);
    },
    onError: (err) => {
      console.error("Forgot password error:", err);
    },
  });
};