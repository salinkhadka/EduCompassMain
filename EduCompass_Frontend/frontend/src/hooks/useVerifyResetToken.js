import { useMutation } from "@tanstack/react-query";
import { verifyResetTokenService } from "../services/userService";

export const useVerifyResetToken = () => {
  return useMutation({
    mutationFn: verifyResetTokenService,
    mutationKey: ["verify_reset_token_key"],
    onError: (err) => {
      console.error("Token verification error:", err);
    },
  });
};