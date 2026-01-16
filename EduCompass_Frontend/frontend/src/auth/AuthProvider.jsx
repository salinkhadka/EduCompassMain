import React, { createContext, useState, useEffect } from 'react';

// Create the context
export const AuthContext = createContext();

// Create the provider component
export const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const login = (userData, token) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  useEffect(() => {
    const loadUserFromStorage = () => {
      const token = localStorage.getItem("token");
      const storedUser = localStorage.getItem("user");

      if (token && storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        logout();
      }
      setLoading(false);
    };

    loadUserFromStorage();

    // Listen for unauthorized events from API calls
    // This allows automatic logout when token expires
    const handleUnauthorized = () => {
      logout();
      // Optional: show a toast notification
      console.log('Session expired. Please login again.');
    };

    window.addEventListener('auth:logout', handleUnauthorized);
    window.addEventListener('unauthorized', handleUnauthorized);

    // Cleanup
    return () => {
      window.removeEventListener('auth:logout', handleUnauthorized);
      window.removeEventListener('unauthorized', handleUnauthorized);
    };
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};