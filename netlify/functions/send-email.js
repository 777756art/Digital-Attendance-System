import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
    },
});

export const handler = async (event) => {
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: 'Method Not Allowed' };
    }

    const { studentName, studentEmail, date, rollNumber, className, includeRemarks } = JSON.parse(event.body);

    const body = `Dear Parent/Guardian,

This is to inform you that ${studentName} (Roll: ${rollNumber}, Class: ${className}) was marked absent on ${date}.
${includeRemarks ? '\nPlease note that regular attendance is important for academic performance. Kindly ensure your child attends school regularly.\n' : ''}
If there is a valid reason for the absence, please send a leave application at your earliest convenience.

Best regards,
School Administration`;

    try {
        await transporter.sendMail({
            from: `"School Admin" <${process.env.GMAIL_USER}>`,
            to: studentEmail,
            subject: `Absence Notification – ${studentName} (${date})`,
            text: body,
        });
        return {
            statusCode: 200,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ success: true, message: 'Email sent successfully' }),
        };
    } catch (error) {
        console.error('Email error:', error);
        return {
            statusCode: 500,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ success: false, error: error.message }),
        };
    }
};
