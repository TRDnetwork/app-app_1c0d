// Login page not applicable — site has no user accounts.
// This file is a placeholder in case future scope includes a private client gallery.

import { Link } from 'react-router-dom';
import { useAuth } from '../lib/auth';

export default function LoginPage() {
  const { isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-400">Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="w-full max-w-md p-8 mx-auto text-center backdrop-blur-lg bg-slate-800/50 rounded-2xl border border-purple-500/20 shadow-2xl">
        <h1 className="text-3xl font-bold text-white mb-2">Welcome</h1>
        <p className="text-gray-300 mb-6">
          This portfolio is publicly accessible. No login is required.
        </p>
        <Link
          to="/"
          className="inline-block px-6 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-cyan-600 transition"
        >
          View Portfolio
        </Link>
      </div>
    </div>
  );
}