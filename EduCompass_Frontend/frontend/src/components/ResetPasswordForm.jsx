import React, { useState, useEffect } from "react";
import { Eye, EyeOff, CheckCircle } from "lucide-react";
import { useResetPassword } from "../hooks/useResetPassword.js";
import { useVerifyResetToken } from "../hooks/useVerifyResetToken.js";
import { useNavigate, useSearchParams } from "react-router-dom";

const NAVY = "#1a3a52";
const GOLD = "#d4af37";

export default function ResetPasswordForm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token"); 

  const { mutate: resetPassword, isPending, isSuccess, error: mutationError } = useResetPassword();
  const { mutate: verifyToken, isPending: isVerifying, error: tokenError } = useVerifyResetToken();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({ password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Verify token on mount
  useEffect(() => {
    if (token) {
      verifyToken(token);
    }
  }, [token]);

  const getPasswordStrength = (password) => {
    if (!password) return { strength: 0, label: "", color: "" };
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;
    if (strength <= 2) return { strength: 33, label: "Weak", color: "#ef4444" };
    if (strength <= 3) return { strength: 66, label: "Medium", color: "#f59e0b" };
    return { strength: 100, label: "Strong", color: "#10b981" };
  };

  const passwordStrength = getPasswordStrength(formData.password);

  const validateField = (name, value) => {
    switch (name) {
      case "password":
        if (!value) return "Password is required";
        if (value.length < 8) return "Password must be at least 8 characters";
        return "";
      case "confirmPassword":
        if (!value) return "Please confirm your password";
        if (value !== formData.password) return "Passwords do not match";
        return "";
      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    if (name === "password" && touched.confirmPassword) {
      setErrors((prev) => ({
        ...prev,
        confirmPassword: value !== formData.confirmPassword ? "Passwords do not match" : "",
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = () => {
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    setErrors(newErrors);
    setTouched({ password: true, confirmPassword: true });

    if (Object.keys(newErrors).length === 0 && token) {
      resetPassword({ token, newPassword: formData.password }, {
        onSuccess: () => {
          navigate("/login");
        }
      });
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  // Loading state while verifying token
  if (isVerifying) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-200 border-t-4 mx-auto mb-4" style={{ borderTopColor: NAVY }}></div>
          <p className="text-gray-600 text-lg">Verifying reset link...</p>
        </div>
      </div>
    );
  }

  // Token invalid or expired
  if (!token || tokenError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4 py-8">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl p-10 text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-red-100 flex items-center justify-center mb-6">
              <svg className="w-10 h-10 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-3" style={{ color: NAVY }}>Invalid Reset Link</h2>
            <p className="text-gray-600 mb-6">{tokenError?.message || "This password reset link is invalid or has expired."}</p>
            <button
              onClick={() => navigate("/forgot-password")}
              className="w-full py-4 rounded-lg font-semibold text-lg text-white transition-all duration-200 hover:shadow-lg mb-4"
              style={{ backgroundColor: NAVY }}
            >
              Request New Link
            </button>
            <a href="/login" className="text-gray-600 hover:underline">Back to Login</a>
          </div>
        </div>
      </div>
    );
  }

  // Form UI
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4 py-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-5" style={{ backgroundColor: NAVY }}>
            <svg viewBox="0 0 24 24" className="w-12 h-12" fill="none">
              <path d="M12 14l9-5-9-5-9 5 9 5z" fill={GOLD} />
              <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" fill="white" opacity="0.8" />
            </svg>
          </div>
          <h2 className="text-4xl font-bold mb-3" style={{ color: NAVY }}>Reset Password</h2>
          <p className="text-gray-600 text-lg">Enter your new password below</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-10 space-y-5">
          {mutationError && (
            <div className="bg-red-50 border-2 border-red-200 rounded-lg p-3">
              <p className="text-red-600 text-sm flex items-center gap-2">⚠ {mutationError.message || "Failed to reset password"}</p>
            </div>
          )}

          {/* Password Field */}
          <div>
            <label className="block text-base font-semibold mb-2" style={{ color: NAVY }}>New Password</label>
            <div className="relative">
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                onBlur={handleBlur}
                onKeyPress={handleKeyPress}
                placeholder="Enter new password"
                className="w-full px-5 py-4 pr-14 text-base rounded-lg border-2 border-gray-300 focus:ring-2 focus:outline-none"
                autoFocus
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors">
                {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
              </button>
            </div>
          </div>

          {/* Confirm Password Field */}
          <div>
            <label className="block text-base font-semibold mb-2" style={{ color: NAVY }}>Confirm New Password</label>
            <div className="relative">
              <input
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                value={formData.confirmPassword}
                onChange={handleChange}
                onBlur={handleBlur}
                onKeyPress={handleKeyPress}
                placeholder="Confirm new password"
                className="w-full px-5 py-4 pr-14 text-base rounded-lg border-2 border-gray-300 focus:ring-2 focus:outline-none"
              />
              <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors">
                {showConfirmPassword ? <EyeOff size={22} /> : <Eye size={22} />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={isPending}
            className="w-full py-4 rounded-lg font-semibold text-lg text-white transition-all duration-200 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: NAVY }}
          >
            {isPending ? "Resetting..." : "Reset Password"}
          </button>
        </div>
      </div>
    </div>
  );
}
