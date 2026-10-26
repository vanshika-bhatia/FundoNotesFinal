import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { storageService } from '../../services/storageService';

/**
 * Main Topic: React Router
 * Main Topic: Storage API like Cookies
 * 
 * ProtectedRoute checks authentication token in Redux or Cookies.
 * Redirects unauthenticated users to /login with state for return redirect.
 */
export const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const cookieToken = storageService.getAuthToken();

  const isAuth = isAuthenticated || !!cookieToken;

  if (!isAuth) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
