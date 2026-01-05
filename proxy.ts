import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { decrypt } from '@/lib/auth'

export async function proxy(request: NextRequest) {
    const session = request.cookies.get('session')?.value
    const path = request.nextUrl.pathname

    // 1. Decrypt session if exists
    let user = null
    if (session) {
        try {
            const payload = await decrypt(session)
            if (payload && payload.expires > Date.now()) {
                user = payload.user
            }
        } catch (error) {
            // Invalid session
        }
    }

    // 2. Protect Admin Routes
    if (path.startsWith('/dashboard')) {
        if (!user) {
            return NextResponse.redirect(new URL('/login', request.url))
        }
        
        // Role Checks
        if (path.startsWith('/dashboard/super-admin') && user.role !== 'super-admin') {
             return NextResponse.redirect(new URL('/dashboard/admin', request.url))
        }
    }

    // 3. Redirect authenticated users away from login
    if (path === '/login' && user) {
        return NextResponse.redirect(new URL('/dashboard/admin', request.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/dashboard/:path*', '/login'],
}
