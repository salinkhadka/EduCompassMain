import React, { useState } from "react"
import { Eye, EyeOff, CheckCircle } from "lucide-react"
import { useSignup } from "../hooks/useSignup"

const NAVY = "#1a3a52"
const GOLD = "#d4af37"

export default function SignupForm() {
  const { mutate: signup, isPending, error: mutationError } = useSignup()
  
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false
  })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  const getPasswordStrength = (password) => {
    if (!password) return { strength: 0, label: "", color: "" }
    
    let strength = 0
    if (password.length >= 8) strength++
    if (password.length >= 12) strength++
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++
    if (/\d/.test(password)) strength++
    if (/[^a-zA-Z0-9]/.test(password)) strength++

    if (strength <= 2) return { strength: 33, label: "Weak", color: "#ef4444" }
    if (strength <= 3) return { strength: 66, label: "Medium", color: "#f59e0b" }
    return { strength: 100, label: "Strong", color: "#10b981" }
  }

  const passwordStrength = getPasswordStrength(formData.password)

  const validateField = (name, value) => {
    switch (name) {
      case "username":
        if (!value) return "username is required"
        if (value.length < 3) return "username must be at least 3 characters"
        if (!/^[a-zA-Z0-9_]+$/.test(value)) return "username can only contain letters, numbers, and underscores"
        return ""
      case "email":
        if (!value) return "Email is required"
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Invalid email address"
        return ""
      case "password":
        if (!value) return "Password is required"
        if (value.length < 6) return "Password must be at least 6 characters"
        return ""
      case "confirmPassword":
        if (!value) return "Please confirm your password"
        if (value !== formData.password) return "Passwords do not match"
        return ""
      case "acceptTerms":
        if (!value) return "You must accept the terms and conditions"
        return ""
      default:
        return ""
    }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    const newValue = type === "checkbox" ? checked : value
    setFormData(prev => ({ ...prev, [name]: newValue }))
    
    if (touched[name]) {
      setErrors(prev => ({ ...prev, [name]: validateField(name, newValue) }))
    }

    if (name === "password" && touched.confirmPassword) {
      setErrors(prev => ({ 
        ...prev, 
        confirmPassword: value !== formData.confirmPassword ? "Passwords do not match" : "" 
      }))
    }
  }

  const handleBlur = (e) => {
    const { name, value, type, checked } = e.target
    const newValue = type === "checkbox" ? checked : value
    setTouched(prev => ({ ...prev, [name]: true }))
    setErrors(prev => ({ ...prev, [name]: validateField(name, newValue) }))
  }

  const handleSubmit = () => {
    const newErrors = {}
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key])
      if (error) newErrors[key] = error
    })

    setErrors(newErrors)
    setTouched({
      username: true,
      email: true,
      password: true,
      confirmPassword: true,
      acceptTerms: true
    })

    if (Object.keys(newErrors).length === 0) {
      const { confirmPassword, acceptTerms, ...signupData } = formData
      signup(signupData, {
        onSuccess: (data) => {
          if (data?.success) {
            alert(data.message || "Signup successful! Please login.")
            // Navigate to login page - replace with your navigation method
            window.location.href = "/login"
          }
        }
      })
    }
  }

  const handleGoogleSignup = () => {
    console.log("Google signup clicked - integrate with your OAuth provider")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4 py-8">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-5" style={{ backgroundColor: NAVY }}>
            <svg viewBox="0 0 24 24" className="w-12 h-12" fill="none">
              <path d="M12 14l9-5-9-5-9 5 9 5z" fill={GOLD} />
              <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" fill="white" opacity="0.8" />
            </svg>
          </div>
          <h2 className="text-4xl font-bold mb-3" style={{ color: NAVY }}>Join EduCompass</h2>
          <p className="text-gray-600 text-lg">Start your educational journey today</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-xl p-10">
          <div className="space-y-5">
            {/* API Error Display */}
            {mutationError && (
              <div className="bg-red-50 border-2 border-red-200 rounded-lg p-3">
                <p className="text-red-600 text-sm flex items-center gap-2">
                  <span>⚠</span> {mutationError.message || "Signup failed"}
                </p>
              </div>
            )}

            {/* username Field */}
            <div>
              <label className="block text-base font-semibold mb-2" style={{ color: NAVY }}>
                Username
              </label>
              <input
                name="username"
                type="text"
                value={formData.username}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`w-full px-5 py-4 text-base rounded-lg border-2 transition-all duration-200 focus:outline-none focus:ring-2 ${
                  touched.username && errors.username
                    ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                    : "border-gray-300 focus:ring-opacity-50"
                }`}
                style={!errors.username && touched.username ? { borderColor: NAVY } : {}}
                placeholder="Choose a username"
              />
              {touched.username && errors.username && (
                <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                  <span>⚠</span> {errors.username}
                </p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-base font-semibold mb-2" style={{ color: NAVY }}>
                Email Address
              </label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`w-full px-5 py-4 text-base rounded-lg border-2 transition-all duration-200 focus:outline-none focus:ring-2 ${
                  touched.email && errors.email
                    ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                    : "border-gray-300 focus:ring-opacity-50"
                }`}
                style={!errors.email && touched.email ? { borderColor: NAVY } : {}}
                placeholder="Enter your email"
              />
              {touched.email && errors.email && (
                <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                  <span>⚠</span> {errors.email}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-base font-semibold mb-2" style={{ color: NAVY }}>
                Password
              </label>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full px-5 py-4 pr-14 text-base rounded-lg border-2 transition-all duration-200 focus:outline-none focus:ring-2 ${
                    touched.password && errors.password
                      ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                      : "border-gray-300 focus:ring-opacity-50"
                  }`}
                  style={!errors.password && touched.password ? { borderColor: NAVY } : {}}
                  placeholder="Create a password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                >
                  {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                </button>
              </div>
              
              {/* Password Strength Indicator */}
              {formData.password && (
                <div className="mt-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium" style={{ color: passwordStrength.color }}>
                      {passwordStrength.label}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full transition-all duration-300 rounded-full"
                      style={{
                        width: `${passwordStrength.strength}%`,
                        backgroundColor: passwordStrength.color
                      }}
                    />
                  </div>
                </div>
              )}
              
              {touched.password && errors.password && (
                <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                  <span>⚠</span> {errors.password}
                </p>
              )}
            </div>

            {/* Confirm Password Field */}
            <div>
              <label className="block text-base font-semibold mb-2" style={{ color: NAVY }}>
                Confirm Password
              </label>
              <div className="relative">
                <input
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full px-5 py-4 pr-14 text-base rounded-lg border-2 transition-all duration-200 focus:outline-none focus:ring-2 ${
                    touched.confirmPassword && errors.confirmPassword
                      ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                      : touched.confirmPassword && !errors.confirmPassword && formData.confirmPassword
                      ? "border-green-400 focus:border-green-500 focus:ring-green-200"
                      : "border-gray-300 focus:ring-opacity-50"
                  }`}
                  style={!errors.confirmPassword && touched.confirmPassword && formData.confirmPassword ? { borderColor: "#10b981" } : {}}
                  placeholder="Confirm your password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                >
                  {showConfirmPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                </button>
                {touched.confirmPassword && !errors.confirmPassword && formData.confirmPassword && (
                  <CheckCircle className="absolute right-16 top-1/2 -translate-y-1/2 text-green-500" size={22} />
                )}
              </div>
              {touched.confirmPassword && errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                  <span>⚠</span> {errors.confirmPassword}
                </p>
              )}
            </div>

            {/* Terms and Conditions */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                name="acceptTerms"
                checked={formData.acceptTerms}
                onChange={handleChange}
                onBlur={handleBlur}
                className="mt-1 w-5 h-5 rounded border-2 border-gray-300 focus:ring-2 focus:ring-opacity-50 cursor-pointer"
                style={{ accentColor: NAVY }}
              />
              <label className="text-base text-gray-600 flex-1">
                I agree to the{" "}
                <a href="/terms" className="font-semibold hover:underline" style={{ color: GOLD }}>
                  Terms and Conditions
                </a>{" "}
                and{" "}
                <a href="/privacy" className="font-semibold hover:underline" style={{ color: GOLD }}>
                  Privacy Policy
                </a>
              </label>
            </div>
            {touched.acceptTerms && errors.acceptTerms && (
              <p className="text-red-500 text-sm -mt-2 flex items-center gap-1">
                <span>⚠</span> {errors.acceptTerms}
              </p>
            )}

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={isPending}
              className="w-full py-4 rounded-lg font-semibold text-lg text-white transition-all duration-200 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: NAVY }}
            >
              {isPending ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Creating account...
                </span>
              ) : (
                "Create Account"
              )}
            </button>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500 text-base font-medium">Or sign up with</span>
              </div>
            </div>

            {/* Google Signup Button
            <button
              onClick={handleGoogleSignup}
              className="w-full py-4 px-5 text-lg rounded-lg font-semibold border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-all duration-200 flex items-center justify-center gap-3"
              style={{ color: NAVY }}
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Sign up with Google
            </button> */}
          </div>

          {/* Login Link */}
          <p className="mt-8 text-center text-base text-gray-600">
            Already have an account?{" "}
            <a href="/login" className="font-semibold hover:underline transition-colors" style={{ color: GOLD }}>
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}