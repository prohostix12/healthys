import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const roleRedirects: Record<string, string> = {
  '/dashboard/admin':        'admin',
  '/dashboard/nutritionist': 'nutritionist',
  '/dashboard/trainer':      'trainer',
  '/dashboard/fitness':      'fitness',
  '/dashboard/user':         'user',
};

function getRoleFromToken(token: string): string {
  try {
    const payloadPart = token.split('.')[1];
    if (!payloadPart) return 'user';
    const decoded = Buffer.from(payloadPart, 'base64').toString('utf-8');
    const parsed = JSON.parse(decoded);
    return parsed.role || 'user';
  } catch {
    return 'user';
  }
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get('healthiys-token')?.value;

  // Protect all dashboard routes
  const isDashboard = pathname.startsWith('/dashboard');
  if (isDashboard) {
    if (!token) {
      return NextResponse.redirect(new URL('/auth/login', req.url));
    }
    
    // Check specific role dashboard permissions
    const userRole = getRoleFromToken(token);
    
    // Match exact dashboard root paths
    for (const [dashPath, requiredRole] of Object.entries(roleRedirects)) {
      if (pathname.startsWith(dashPath) && userRole !== requiredRole) {
        // Redirect to their own dashboard if they attempt to access another role's dashboard
        return NextResponse.redirect(new URL(`/dashboard/${userRole}`, req.url));
      }
    }
  }

  // Protect auth pages from already-logged-in users
  const isAuth = pathname.startsWith('/auth');
  if (isAuth && token) {
    const role = getRoleFromToken(token);
    return NextResponse.redirect(new URL(`/dashboard/${role}`, req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/auth/:path*'],
};
