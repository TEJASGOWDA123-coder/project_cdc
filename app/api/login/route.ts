
import { NextResponse } from 'next/server'
import db from '@/lib/db'
import { cookies } from 'next/headers'

export async function POST(request: Request) {
    try {
        const { username, password } = await request.json()

        const user = db.prepare('SELECT * FROM users WHERE username = ? AND password = ?').get(username, password) as any

        if (!user) {
            return NextResponse.json({ success: false, error: 'Invalid credentials' }, { status: 401 })
        }

        const session = {
            userId: user.id,
            username: user.username,
            role: user.role
        }

        const cookieStore = await cookies()
        cookieStore.set('session', JSON.stringify(session), {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge: 60 * 60 * 24 // 1 day
        })

        return NextResponse.json({ success: true, role: user.role })
    } catch (error: any) {
        console.error('Login error:', error)
        return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 })
    }
}
