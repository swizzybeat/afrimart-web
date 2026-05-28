import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const role = request.cookies.get('role')?.value;
    const token = request.cookies.get('token')?.value; // Note: We might want to sync token to cookie too if needed

    // Redirect unauthenticated users from protected routes
    const isProtectedRoute = pathname.startsWith('/admin') ||
        pathname.startsWith('/vendor') ||
        pathname.startsWith('/courier') ||
        pathname === '/checkout' ||
        pathname === '/orders';

    if (isProtectedRoute && !role) {
        return NextResponse.redirect(new URL('/auth/login', request.url));
    }

    // Role-specific protection
    if (pathname.startsWith('/admin') && role !== 'ADMIN') {
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    if (pathname.startsWith('/vendor') && role !== 'VENDOR' && role !== 'ADMIN') {
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    if (pathname.startsWith('/courier') && role !== 'COURIER' && role !== 'ADMIN') {
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    // Redirect logged-in users away from auth pages
    if (pathname.startsWith('/auth') && role) {
        return NextResponse.redirect(new URL('/', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/admin/:path*',
        '/vendor/:path*',
        '/courier/:path*',
        '/auth/:path*',
        '/checkout',
        '/orders',
    ],
};
