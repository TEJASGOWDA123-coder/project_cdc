import { NextRequest, NextResponse } from 'next/server'
import db from '@/lib/db'
import bcrypt from 'bcryptjs'
import { randomUUID } from 'crypto'

export async function GET(request: NextRequest) {
    try {
        // Check if admin already exists
        const stmt = db.prepare('SELECT id FROM users WHERE username = ?')
        const admin = stmt.get('admin')

        if (admin) {
            return NextResponse.json({ message: 'Admin user already exists' })
        }

        // Create admin user
        const hashedPassword = await bcrypt.hash('admin123', 10)
        const id = randomUUID()

        const insert = db.prepare(`
            INSERT INTO users (id, username, password_hash, role)
            VALUES (?, ?, ?, ?)
        `)

        insert.run(id, 'admin', hashedPassword, 'super-admin')

        return NextResponse.json({ 
            success: true, 
            message: 'Admin user created successfully. Credentials: admin / admin123' 
        })

    } catch (error) {
        console.error('Setup error:', error)
        return NextResponse.json(
            { error: 'Failed to setup admin user' },
            { status: 500 }
        )
    }
}
