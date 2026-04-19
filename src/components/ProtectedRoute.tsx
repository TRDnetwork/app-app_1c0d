// No protected routes — entire site is public.
// This component allows unrestricted access.

import { Navigate } from 'react-router-dom';
import { useAuth } from '../lib/auth';

interface ProtectedRouteProps {
  children: JSX.Element;
  requiredRole?: string;
}

export default function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-400">Loading...</p>
      </div>
    );
  }

  // Always allow access — no authentication
  if (!isAuthenticated) {
    return children;
  }

  // Role check stub (no roles in current scope)
  if (requiredRole) {
    console.warn(`Role check for "${requiredRole}" not implemented — access allowed.`);
  }

  return children;
}