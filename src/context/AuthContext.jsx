// src/context/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import { logout as apiLogout } from '../services/api'; // Import the logout function from api.js

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('authToken'));
  const [user, setUser] = useState(null); // User info can be stored here later

  useEffect(() => {
    // If token changes, update localStorage. If token is removed, remove from localStorage.
    if (token) {
      localStorage.setItem('authToken', token);
    } else {
      localStorage.removeItem('authToken');
    }
  }, [token]);

  const login = (newToken) => {
    setToken(newToken);
    // You might want to fetch user details here and set the user state
  };

  const logout = async () => {
    try {
      await apiLogout(); // Call the API logout endpoint
    } catch (error) {
      console.error('Logout API call failed:', error);
      // Optionally, handle error more gracefully, e.g., show a toast message
    } finally {
      setToken(null);
      setUser(null);
    }
  };

  const value = {
    token,
    user,
    isAuthenticated: !!token,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook to use the auth context easily
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
