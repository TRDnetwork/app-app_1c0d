// No authentication provider needed — site is fully public.
// No protected routes or user sessions.
// This component is a stub for future use if gated content (e.g. client portal) is added.

import { createContext, useState, useEffect, ReactNode } from 'react';

export const AuthContext = createContext({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  signOut: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate auth check delay for consistency with pattern
    const timer = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user: null,
        isAuthenticated: false,
        isLoading,
        signOut: () => {},
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};