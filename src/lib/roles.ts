// No user roles — site is public-facing with no admin or gated content.
// This file is a stub for future extensibility.

export type UserRole = 'user' | 'admin' | 'moderator';

export const defaultRole: UserRole = 'user';

export const hasRole = (userRole: UserRole, requiredRole: UserRole): boolean => {
  // Role hierarchy stub
  if (requiredRole === 'admin') return userRole === 'admin';
  return true;
};