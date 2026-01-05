
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
    const session = request.cookies.get('session')
    const { pathname } = request.nextUrl

    // Protect all dashboard routes
    if (pathname.startsWith('/dashboard')) {
        if (!session) {
            return NextResponse.redirect(new URL('/login', request.url))
        }

        try {
            const userData = JSON.parse(session.value)

            // Check for specific role access
            if (pathname.startsWith('/dashboard/super-admin') && userData.role !== 'SUPER_ADMIN') {
                return NextResponse.redirect(new URL('/dashboard/admin', request.url))
            }

            if (pathname.startsWith('/dashboard/admin') && userData.role !== 'ADMIN' && userData.role !== 'SUPER_ADMIN') {
                return NextResponse.redirect(new URL('/login', request.url))
            }
        } catch (e) {
            return NextResponse.redirect(new URL('/login', request.url))
        }
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/dashboard/:path*', '/api/requests/:path*'],
}
