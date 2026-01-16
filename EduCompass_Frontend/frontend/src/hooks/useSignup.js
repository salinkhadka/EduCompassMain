import { useMutation } from "@tanstack/react-query";
import { registerUserService } from "../services/authService";
export const useSignup = () => {

  return useMutation({
    mutationFn: registerUserService,
    mutationKey: ["signup_key"],
    onSuccess: (data) => {
      console.log("Signup response:", data);
      if (data?.success) {
        // toast.success(data.message || "Signup successful! Please login.");
      } else {
        // toast.error(data.message || "Signup failed");
      }
    },
    onError: (err) => {
      // toast.error(err.message || "Signup failed");
    },
  });
};
