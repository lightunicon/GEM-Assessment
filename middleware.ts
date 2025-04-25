import { createMiddlewareClient } from "@supabase/auth-helpers-nextjs"
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  const supabase = createMiddlewareClient(
    {
      req,
      res,
    },
    {
      supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL!,
      supabaseKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    },
  )

  try {
    // Get the current session without trying to refresh it first
    const {
      data: { session },
    } = await supabase.auth.getSession()

    // Define public routes that don't require authentication
    const publicRoutes = ["/", "/login", "/signup", "/forgot-password"]
    const isPublicRoute = publicRoutes.includes(req.nextUrl.pathname) || req.nextUrl.pathname.startsWith("/assessment")

    // If user is not signed in and trying to access a protected route,
    // redirect to login
    if (!session && !isPublicRoute) {
      return NextResponse.redirect(new URL("/login", req.url))
    }

    // If user is signed in and trying to access auth pages,
    // redirect to home
    if (session && ["/login", "/signup"].includes(req.nextUrl.pathname)) {
      return NextResponse.redirect(new URL("/", req.url))
    }
  } catch (error) {
    // If there's an error with authentication, don't block the request
    // Just let it continue and handle auth in the components
    console.error("Auth error in middleware:", error)
  }

  return res
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
