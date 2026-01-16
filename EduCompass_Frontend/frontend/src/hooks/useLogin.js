import { useMutation } from "@tanstack/react-query";
import { loginUserService } from "../services/authService";
import { AuthContext } from "../auth/AuthProvider";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";

export const useLogin = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: loginUserService,
    mutationKey: ["login_key"],
    onSuccess: (data) => {
      console.log("Login response:", data);

      const token = data?.token;
      const user = data?.data;

      if (token && user) {
        login(user, token); // save in context/localStorage
        // toast.success("Login successful!");
        // Navigate based on role if needed
        navigate("/dashboard"); 
      } else {
        // toast.error("Invalid login response");
      }
    },
    onError: (err) => {
      toast.error(err.message || "Login failed");
    },
  });
};
