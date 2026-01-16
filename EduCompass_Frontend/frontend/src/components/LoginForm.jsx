import React, { useState, useEffect } from "react"
import { Eye, EyeOff } from "lucide-react"
import { useLogin } from "../hooks/useLogin"
import { useGoogleLogin } from "../hooks/useGoogleLogin"

const NAVY = "#1a3a52"
const GOLD = "#d4af37"

export default function LoginForm() {
  const { mutate: login, isPending, error: mutationError } = useLogin()
  const { mutate: googleLogin, isPending: isGooglePending, error: googleError } = useGoogleLogin()
  
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({ email: "", password: "" })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  // Initialize Google Sign-In with proper configuration
  useEffect(() => {
    const loadGoogleScript = () => {
      // Check if script already exists
      if (document.querySelector('script[src="https://accounts.google.com/gsi/client"]')) {
        initializeGoogleSignIn();
        return;
      }

      const script = document.createElement('script')
      script.src = 'https://accounts.google.com/gsi/client'
      script.async = true
      script.defer = true
      script.onload = initializeGoogleSignIn
      script.onerror = () => console.error('Failed to load Google Sign-In script')
      document.body.appendChild(script)
    }

    const initializeGoogleSignIn = () => {
      if (window.google) {
        try {
          window.google.accounts.id.initialize({
            client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
            callback: handleGoogleResponse,
            auto_select: false,
            cancel_on_tap_outside: true,
          })
          
          // Render the button in a div
          const buttonDiv = document.getElementById("google-signin-button")
          if (buttonDiv) {
            window.google.accounts.id.renderButton(
              buttonDiv,
              {
                theme: "outline",
                size: "large",
                width: buttonDiv.offsetWidth,
                text: "continue_with",
                shape: "rectangular",
              }
            )
          }
        } catch (error) {
          console.error('Error initializing Google Sign-In:', error)
        }
      }
    }

    loadGoogleScript()
  }, [])

  const handleGoogleResponse = (response) => {
    console.log("Google response received:", response)
    if (response.credential) {
      console.log("Calling googleLogin with credential")
      try {
        googleLogin(response.credential)
      } catch (error) {
        console.error("Error calling googleLogin:", error)
      }
    } else {
      console.error("No credential in Google response")
    }
  }

  const validateField = (name, value) => {
    switch (name) {
      case "email":
        if (!value) return "Email is required"
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Invalid email address"
        return ""
      case "password":
        if (!value) return "Password is required"
        if (value.length < 6) return "Password must be at least 6 characters"
        return ""
      default:
        return ""
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    
    if (touched[name]) {
      setErrors(prev => ({ ...prev, [name]: validateField(name, value) }))
    }
  }

  const handleBlur = (e) => {
    const { name, value } = e.target
    setTouched(prev => ({ ...prev, [name]: true }))
    setErrors(prev => ({ ...prev, [name]: validateField(name, value) }))
  }

  const handleSubmit = () => {
    const newErrors = {}
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key])
      if (error) newErrors[key] = error
    })

    setErrors(newErrors)
    setTouched({ email: true, password: true })

    if (Object.keys(newErrors).length === 0) {
      login(formData)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit()
    }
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
          <h2 className="text-4xl font-bold mb-3" style={{ color: NAVY }}>Welcome Back</h2>
          <p className="text-gray-600 text-lg">Sign in to continue your educational journey</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-xl p-10">
          <div className="space-y-6">
            {/* API Error Display */}
            {mutationError && (
              <div className="bg-red-50 border-2 border-red-200 rounded-lg p-3">
                <p className="text-red-600 text-sm flex items-center gap-2">
                  <span>⚠</span> {mutationError.message || "Login failed"}
                </p>
              </div>
            )}

            {/* Google Error Display */}
            {googleError && (
              <div className="bg-red-50 border-2 border-red-200 rounded-lg p-3">
                <p className="text-red-600 text-sm flex items-center gap-2">
                  <span>⚠</span> {googleError.message || "Google login failed"}
                </p>
              </div>
            )}

            {/* Google Login Loading State */}
            {isGooglePending && (
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-3">
                <p className="text-blue-600 text-sm flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Signing in with Google...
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
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                onKeyPress={handleKeyPress}
                className={`w-full px-5 py-4 text-base rounded-lg border-2 transition-all duration-200 focus:outline-none focus:ring-2 ${
                  touched.email && errors.email
                    ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                    : "border-gray-300 focus:ring-opacity-50"
                }`}
                style={!errors.email && touched.email ? { borderColor: NAVY, '--tw-ring-color': GOLD } : {}}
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
                  onKeyPress={handleKeyPress}
                  className={`w-full px-5 py-4 pr-14 text-base rounded-lg border-2 transition-all duration-200 focus:outline-none focus:ring-2 ${
                    touched.password && errors.password
                      ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                      : "border-gray-300 focus:ring-opacity-50"
                  }`}
                  style={!errors.password && touched.password ? { borderColor: NAVY, '--tw-ring-color': GOLD } : {}}
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                >
                  {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                </button>
              </div>
              {touched.password && errors.password && (
                <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                  <span>⚠</span> {errors.password}
                </p>
              )}
            </div>

            {/* Forgot Password */}
            <div className="flex justify-end">
              <a href="/forgot-password" className="text-base font-medium hover:underline transition-colors" style={{ color: GOLD }}>
                Forgot Password?
              </a>
            </div>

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
                  Signing in...
                </span>
              ) : (
                "Sign In"
              )}
            </button>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500 text-base font-medium">Or continue with</span>
              </div>
            </div>

            {/* Google Login Button - Now renders Google's official button */}
            <div id="google-signin-button" className="flex justify-center"></div>
          </div>

          {/* Sign Up Link */}
          <p className="mt-8 text-center text-base text-gray-600">
            New to EduCompass?{" "}
            <a href="/signup" className="font-semibold hover:underline transition-colors" style={{ color: GOLD }}>
              Create an account
            </a>
          </p>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-500 mt-6">
          By signing in, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  )
}