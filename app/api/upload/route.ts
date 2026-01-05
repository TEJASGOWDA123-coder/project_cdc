import { NextRequest, NextResponse } from 'next/server'
import { writeFile } from 'fs/promises'
import path from 'path'
import { randomUUID } from 'crypto'

export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData()
        const file = formData.get('file') as File | null

        if (!file) {
            return NextResponse.json({ error: 'No file uploaded' }, { status: 400 })
        }

        const bytes = await file.arrayBuffer()
        const buffer = Buffer.from(bytes)

        const filename = `${randomUUID()}-${file.name.replace(/\s+/g, '_')}`
        const uploadPath = path.join(process.cwd(), 'public', 'uploads', filename)

        await writeFile(uploadPath, buffer)

        const fileUrl = `/uploads/${filename}`

        return NextResponse.json({
            success: true,
            fileUrl,
            fileName: file.name
        })
    } catch (error) {
        console.error('Error uploading file:', error)
        return NextResponse.json({ error: 'Failed to upload file' }, { status: 500 })
    }
}
