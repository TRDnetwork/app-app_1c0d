// No authentication middleware — all routes are public.
// Vercel serverless functions handle their own rate limiting and input sanitization.

import { NextRequest } from 'next/server';

// This middleware is a no-op
export function authMiddleware(request: NextRequest) {
  return null;
}

// Explicit export to avoid tree-shaking issues
export const config = {
  matcher: ['/api/:function*'],
};