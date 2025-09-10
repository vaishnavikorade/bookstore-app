import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading, isAdmin } = useAuth();

  if (loading) {
    // You can render a loading spinner here
    return <div>Loading authentication...</div>;
  }

  if (!user) {
    // Not authenticated, redirect to login page
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && !isAdmin) {
    // Authenticated but not an admin, redirect to home or show unauthorized message
    return <Navigate to="/" replace />; // Or return <div>You are not authorized to view this page.</div>;
  }

  return children; // User is authenticated and authorized, render the child component
};

export default ProtectedRoute;