import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(req: NextRequest) {
    const res = NextResponse.next()
    const supabase = createMiddlewareClient(
        {
            req,
            res
        },
        {
            supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL!,
            supabaseKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        }
    )

    // Refresh session if expired - required for Server Components
    const { data: { session: refreshedSession } } = await supabase.auth.getSession()
    console.log('Refreshed session in middleware:', refreshedSession);

    const {
        data: { session },
    } = await supabase.auth.getSession()
    console.log('Current session in middleware:', session);
    console.log('Request path:', req.nextUrl.pathname);

    // Define public routes that don't require authentication
    const publicRoutes = ['/', '/login', '/signup', '/forgot-password']

    // If user is not signed in and trying to access a protected route,
    // redirect to login
    if (!session && !publicRoutes.includes(req.nextUrl.pathname)) {
        console.log('No session found, redirecting to login');
        return NextResponse.redirect(new URL('/login', req.url))
    }

    // If user is signed in and trying to access auth pages,
    // redirect to home
    if (session && ['/login', '/signup'].includes(req.nextUrl.pathname)) {
        console.log('Session found, redirecting to home');
        return NextResponse.redirect(new URL('/', req.url))
    }

    return res
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
