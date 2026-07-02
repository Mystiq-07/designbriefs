import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // Refresh session (required for SSR auth)
  let user = null
  try {
    const { data } = await supabase.auth.getUser()
    user = data.user
  } catch (_) {
    // Supabase unavailable — skip auth check, allow all routes
    return supabaseResponse
  }

  // Protect /dashboard — redirect to sign-in if not authed
  if (!user && request.nextUrl.pathname.startsWith('/dashboard')) {
    const url = request.nextUrl.clone()
    url.pathname = '/sign-in'
    url.searchParams.set('redirect', request.nextUrl.pathname)
    return NextResponse.redirect(url)
  }

  // TODO: re-enable admin auth before going live
  // if (request.nextUrl.pathname.startsWith('/admin')) {
  //   if (!user || user.email !== process.env.ADMIN_EMAIL) {
  //     const url = request.nextUrl.clone()
  //     url.pathname = '/'
  //     return NextResponse.redirect(url)
  //   }
  // }

  return supabaseResponse
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
