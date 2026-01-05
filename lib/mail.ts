import nodemailer from 'nodemailer'

export async function sendNotificationEmail(to: string, name: string, status: string, comments: string) {
    console.log(`[Mail] Attempting to send email to ${to}...`)

    // Ensure these are defined in your .env file
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        console.error('[Mail] ERROR: EMAIL_USER or EMAIL_PASS not found in environment variables.')
        return { success: false, error: 'Environment variables missing' }
    }

    const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false, // Must be false for port 587
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    })

    const statusText = status === 'Resolved' ? 'Accepted' : 'Rejected'

    const mailOptions = {
        from: `"CDC Support" <${process.env.EMAIL_USER}>`,
        to,
        subject: `Update on your Request: ${statusText}`,
        html: `
            <div style="font-family: sans-serif; padding: 20px;">
                <h2>Request Update: ${statusText}</h2>
                <p>Hello ${name},</p>
                <p>Your request status has been updated to: <strong>${statusText}</strong></p>
                <div style="background: #f0f7ff; padding: 15px; border-radius: 5px; margin: 10px 0;">
                    <strong>Super Admin Comments:</strong><br/>
                    ${comments || "No comments provided."}
                </div>
                <p>Regards,<br/>CDC Support Team</p>
            </div>
        `,
    }

    try {
        await transporter.sendMail(mailOptions)
        console.log(`[Mail] Email successfully sent to ${to}`)
        return { success: true }
    } catch (error) {
        console.error('[Mail] Error sending email:', error)
        return { success: false, error }
    }
}