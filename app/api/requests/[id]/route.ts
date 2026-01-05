import { NextRequest, NextResponse } from 'next/server'
import db from '@/lib/db'
import { randomUUID } from 'crypto'

export async function PATCH(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const body = await request.json()
        const { status, performedBy } = body
        const { id } = await params

        if (!status) {
            return NextResponse.json(
                { error: 'Status is required' },
                { status: 400 }
            )
        }

        // Update request status
        const stmt = db.prepare(`
      UPDATE block_requests 
      SET status = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `)

        stmt.run(status, id)

        // Create audit log
        const auditStmt = db.prepare(`
      INSERT INTO audit_logs (id, action, performed_by, request_id)
      VALUES (?, ?, ?, ?)
    `)

        auditStmt.run(
            randomUUID(),
            `Status updated to ${status}`,
            performedBy || 'Admin',
            id
        )

        // Email Notification Logic
        if (status === 'Resolved' || status === 'Rejected') {
            console.log(`[Email] Logic triggered for status: ${status}`)
            try {
                const { sendNotificationEmail } = await import('@/lib/mail')

                // Get student info
                const studentStmt = db.prepare('SELECT email, name FROM block_requests WHERE id = ?')
                const student = studentStmt.get(id) as { email: string, name: string }

                if (student && student.email) {
                    console.log(`[Email] Found student: ${student.email}`)
                    // Get latest Super Admin comment
                    const commentStmt = db.prepare('SELECT text FROM comments WHERE request_id = ? AND author = ? ORDER BY timestamp DESC LIMIT 1')
                    const lastComment = commentStmt.get(id, 'Super Admin') as { text: string } | undefined

                    console.log(`[Email] Found Super Admin comment: ${lastComment?.text || 'None'}`)

                    // Trigger email
                    const mailResult = await sendNotificationEmail(student.email, student.name, status, lastComment?.text || '')
                    console.log(`[Email] Send result:`, mailResult)
                } else {
                    console.warn(`[Email] Skipping: Student email not found for ID ${id}`)
                }
            } catch (mailErr) {
                console.error(`[Email] Critical failure in trigger logic:`, mailErr)
            }
        }

        return NextResponse.json({ success: true, message: 'Status updated successfully' })
    } catch (error) {
        console.error('Error updating request:', error)
        return NextResponse.json(
            { error: 'Failed to update request' },
            { status: 500 }
        )
    }
}

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params

        const stmt = db.prepare('SELECT * FROM block_requests WHERE id = ?')
        const blockRequest = stmt.get(id)

        if (!blockRequest) {
            return NextResponse.json(
                { error: 'Request not found' },
                { status: 404 }
            )
        }

        // Get audit logs
        const auditStmt = db.prepare(`
      SELECT * FROM audit_logs 
      WHERE request_id = ? 
      ORDER BY timestamp DESC
    `)
        const auditLogs = auditStmt.all(id)

        return NextResponse.json({
            success: true,
            data: { ...blockRequest, auditLogs }
        })
    } catch (error) {
        console.error('Error fetching request:', error)
        return NextResponse.json(
            { error: 'Failed to fetch request' },
            { status: 500 }
        )
    }
}
