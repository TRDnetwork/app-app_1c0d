// No authentication required for this static portfolio site.
// All user interactions (contact, print purchase) are stateless or client-session-scoped.
// Stripe Checkout and contact form do not require user login.
// This file exists for future extensibility but exports no auth logic.

export const supabase = null;

export const AuthContext = null;

export const useAuth = () => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  signIn: () => Promise.resolve(),
  signOut: () => Promise.resolve(),
  signUp: () => Promise.resolve(),
});