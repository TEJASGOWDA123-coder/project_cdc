import { NextRequest, NextResponse } from 'next/server'
import db from '@/lib/db'
import bcrypt from 'bcryptjs'
import { randomUUID } from 'crypto'

export async function GET(request: NextRequest) {
    try {
        const stmt = db.prepare('SELECT id, username, role, created_at FROM users ORDER BY created_at DESC')
        const users = stmt.all()
        return NextResponse.json({ success: true, data: users })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 })
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { username, password, role } = body

        if (!username || !password || !role) {
            return NextResponse.json({ error: 'All fields required' }, { status: 400 })
        }

        // Check unique
        const check = db.prepare('SELECT id FROM users WHERE username = ?')
        if (check.get(username)) {
            return NextResponse.json({ error: 'Username already exists' }, { status: 409 })
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        const id = randomUUID()

        const insert = db.prepare('INSERT INTO users (id, username, password_hash, role) VALUES (?, ?, ?, ?)')
        insert.run(id, username, hashedPassword, role)

        return NextResponse.json({ success: true, message: 'User created' })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create user' }, { status: 500 })
    }
}

export async function DELETE(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const id = searchParams.get('id')

        if (!id) {
            return NextResponse.json({ error: 'ID required' }, { status: 400 })
        }

        // Prevent deleting self? (Frontend should handle, or check session here)
        // For now basic delete
        const stmt = db.prepare('DELETE FROM users WHERE id = ?')
        stmt.run(id)

        return NextResponse.json({ success: true, message: 'User deleted' })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete user' }, { status: 500 })
    }
}
