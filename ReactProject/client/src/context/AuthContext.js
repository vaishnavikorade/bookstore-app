import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

// Create the Auth Context
export const AuthContext = createContext();

// Create the Auth Provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);

  // Function to load user from token
  const loadUser = async () => {
    if (token) {
      axios.defaults.headers.common['x-auth-token'] = token;
      try {
        const res = await axios.get('http://localhost:5000/api/auth');
        console.log("Loaded user:", res.data);
        setUser(res.data);
      } catch (err) {
        console.error('Error loading user:', err.message);
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
      }
    }
    setLoading(false);
  };

  // Run loadUser on component mount or when token changes
  useEffect(() => {
    loadUser();
  }, [token]);

  // Login function
  const login = async (email, password) => {
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      console.log("Backend login response:",res.data);
      localStorage.setItem('token', res.data.token);
      setToken(res.data.token);
      setUser(res.data.user);
      axios.defaults.headers.common['x-auth-token'] = res.data.token; 
      return { success: true, user:res.data.user };
    } catch (err) {
      console.error('Login error:', err.response?.data?.msg || err.message);
      return { success: false, message: err.response?.data?.msg || 'Login failed' };
    }
  };

  // Register function
  const register = async (username, email, password,role='user') => {
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', { username, email, password ,role});
      localStorage.setItem('token', res.data.token);
      setToken(res.data.token);
      setUser(res.data.user);
      axios.defaults.headers.common['x-auth-token'] = res.data.token;
      return { success: true };
    } catch (err) {
      console.error('Register error:', err.response?.data?.msg || err.message);
      return { success: false, message: err.response?.data?.msg || 'Registration failed' };
    }
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    delete axios.defaults.headers.common['x-auth-token']; // Remove header
  };

  // Check if user is admin
  const isAdmin = user && user.role?.toLowerCase() === 'admin';

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use AuthContext
export const useAuth = () => useContext(AuthContext);