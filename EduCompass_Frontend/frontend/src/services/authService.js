import { registerUserApi, loginUserApi ,googleLoginApi} from "../api/authApi";

// Register service
export const registerUserService = async (formData) => {
  try {
    const response = await registerUserApi(formData);
    return response.data; // backend returns { success, message }
  } catch (err) {
    console.error(err);
    throw err.response?.data || { message: "Registration failed" };
  }
};

// Login service
export const loginUserService = async (formData) => {
  try {
    const response = await loginUserApi(formData);
    return response.data; // backend returns { success, token, data }
  } catch (err) {
    console.error(err);
    throw err.response?.data || { message: "Login failed" };
  }
};
// authService.js
export const googleLoginService = async (credential) => {
  console.log("Sending credential to backend:", credential);
  
  const response = await fetch('http://localhost:3000/api/users/google-login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ credential }),
  });
  
  console.log("Backend response status:", response.status);
  
  if (!response.ok) {
    const errorData = await response.json();
    console.error("Backend error:", errorData);
    throw new Error(errorData.message || 'Google login failed');
  }
  
  const data = await response.json();
  console.log("Backend success:", data);
  return data;
};
