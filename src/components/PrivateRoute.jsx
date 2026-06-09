import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="app-container">
        <div className="bg-glow-1"></div>
        <div className="bg-glow-2"></div>
        <div className="page-loader">
          <div className="spinner"></div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Securing session...</p>
        </div>
      </div>
    );
  }

  // If user is authenticated, render the child component, else redirect to login page
  return user ? children : <Navigate to="/login" replace />;
};

export default PrivateRoute;
