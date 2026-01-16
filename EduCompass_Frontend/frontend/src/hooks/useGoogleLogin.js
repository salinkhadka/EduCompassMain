import { useMutation } from "@tanstack/react-query";
import { googleLoginService } from "../services/authService";
import { AuthContext } from "../auth/AuthProvider";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";

export const useGoogleLogin = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: googleLoginService,
    mutationKey: ["google_login_key"],
    onSuccess: (data) => {
      console.log("Google login response:", data);

      const token = data?.token;
      const user = data?.data;

      if (token && user) {
        login(user, token);
        navigate("/dashboard");
      }
    },
    onError: (err) => {
      console.error("Google login error:", err);
    },
  });
};