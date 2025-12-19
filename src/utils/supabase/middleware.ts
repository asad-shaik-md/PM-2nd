import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set(name, value)
          })
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // Do not run Supabase code during static generation
  // and make sure we have the user
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const url = request.nextUrl.clone()

  // Protected Routes
  const isAuthPage = url.pathname.startsWith('/login') || url.pathname.startsWith('/signup') || url.pathname.startsWith('/forgot-password') || url.pathname.startsWith('/reset-password')
  const isStudentPage = url.pathname.startsWith('/student')
  const isMarkerPage = url.pathname.startsWith('/marker')

  if (!user && (isStudentPage || isMarkerPage)) {
    // Redirect unauthenticated users to login
    url.pathname = '/login'
    return NextResponse.redirect(url)
  }

  if (user) {
    // Redirect authenticated users away from auth pages
    if (isAuthPage) {
        const role = user.user_metadata.role
        if (role === 'student') {
            url.pathname = '/student/dashboard'
            return NextResponse.redirect(url)
        } else if (role === 'marker') {
             url.pathname = '/marker/dashboard'
             return NextResponse.redirect(url)
        }
        // Fallback if no role or unknown
        url.pathname = '/'
        return NextResponse.redirect(url)
    }

    // Role-based protection
    const role = user.user_metadata.role
    if (isStudentPage && role !== 'student') {
        // Prevent non-students from accessing student pages
        url.pathname = '/marker/dashboard' // or root
        if (role !== 'marker') url.pathname = '/'
        return NextResponse.redirect(url)
    }

    if (isMarkerPage && role !== 'marker') {
        // Prevent non-markers from accessing marker pages
        url.pathname = '/student/dashboard'
        if (role !== 'student') url.pathname = '/'
        return NextResponse.redirect(url)
    }
  }

  return supabaseResponse
}
