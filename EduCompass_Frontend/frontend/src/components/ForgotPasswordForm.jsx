import React, { useState } from "react"
import { ArrowLeft } from "lucide-react"
import { useForgotPassword } from "../hooks/useForgotPassword.js"

const NAVY = "#1a3a52"
const GOLD = "#d4af37"

export default function ForgotPasswordForm() {
  const { mutate: forgotPassword, isPending, isSuccess, error: mutationError } = useForgotPassword()
  
  const [email, setEmail] = useState("")
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState(false)

  const validateEmail = (value) => {
    if (!value) return "Email is required"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Invalid email address"
    return ""
  }

  const handleChange = (e) => {
    const value = e.target.value
    setEmail(value)
    
    if (touched) {
      setErrors({ email: validateEmail(value) })
    }
  }

  const handleBlur = () => {
    setTouched(true)
    setErrors({ email: validateEmail(email) })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const error = validateEmail(email)
    setErrors({ email: error })
    setTouched(true)

    if (!error) {
      forgotPassword(email)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4 py-8">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <a 
          href="/login" 
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          <span className="font-medium">Back to Login</span>
        </a>

        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-5" style={{ backgroundColor: NAVY }}>
            <svg viewBox="0 0 24 24" className="w-12 h-12" fill="none">
              <path d="M12 14l9-5-9-5-9 5 9 5z" fill={GOLD} />
              <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" fill="white" opacity="0.8" />
            </svg>
          </div>
          <h2 className="text-4xl font-bold mb-3" style={{ color: NAVY }}>Forgot Password?</h2>
          <p className="text-gray-600 text-lg">
            {isSuccess 
              ? "Check your email for reset instructions" 
              : "No worries, we'll send you reset instructions"}
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-xl p-10">
          {isSuccess ? (
            // Success State
            <div className="text-center space-y-6">
              <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center">
                <svg className="w-10 h-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-2" style={{ color: NAVY }}>
                  Email Sent!
                </h3>
                <p className="text-gray-600">
                  We've sent password reset instructions to <strong>{email}</strong>
                </p>
              </div>

              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  <strong>Didn't receive the email?</strong> Check your spam folder or{" "}
                  <button 
                    onClick={() => forgotPassword(email)}
                    disabled={isPending}
                    className="underline font-semibold hover:text-blue-600"
                  >
                    click here to resend
                  </button>
                </p>
              </div>

              <button
                onClick={() => window.location.href = "/login"}
                className="w-full py-4 rounded-lg font-semibold text-lg text-white transition-all duration-200 hover:shadow-lg"
                style={{ backgroundColor: NAVY }}
              >
                Back to Login
              </button>
            </div>
          ) : (
            // Form State
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* API Error Display */}
              {mutationError && (
                <div className="bg-red-50 border-2 border-red-200 rounded-lg p-3">
                  <p className="text-red-600 text-sm flex items-center gap-2">
                    <span>⚠</span> {mutationError.message || "Failed to send reset email"}
                  </p>
                </div>
              )}

              {/* Email Field */}
              <div>
                <label className="block text-base font-semibold mb-2" style={{ color: NAVY }}>
                  Email Address
                </label>
                <input
                  name="email"
                  type="email"
                  value={email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full px-5 py-4 text-base rounded-lg border-2 transition-all duration-200 focus:outline-none focus:ring-2 ${
                    touched && errors.email
                      ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                      : "border-gray-300 focus:ring-opacity-50"
                  }`}
                  style={!errors.email && touched ? { borderColor: NAVY } : {}}
                  placeholder="Enter your email"
                  autoFocus
                />
                {touched && errors.email && (
                  <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                    <span>⚠</span> {errors.email}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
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
                    Sending...
                  </span>
                ) : (
                  "Send Reset Link"
                )}
              </button>

              {/* Additional Help */}
              <div className="text-center pt-4">
                <p className="text-sm text-gray-600">
                  Remember your password?{" "}
                  <a href="/login" className="font-semibold hover:underline" style={{ color: GOLD }}>
                    Sign in
                  </a>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}