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

    const { students, date, includeRemarks } = JSON.parse(event.body);
    const results = [];

    for (const student of students) {
        const body = `Dear Parent/Guardian,

This is to inform you that ${student.name} (Roll: ${student.rollNumber}, Class: ${student.className}) was marked absent on ${date}.
${includeRemarks ? '\nPlease note that regular attendance is important for academic performance. Kindly ensure your child attends school regularly.\n' : ''}
If there is a valid reason for the absence, please send a leave application at your earliest convenience.

Best regards,
School Administration`;

        try {
            await transporter.sendMail({
                from: `"School Admin" <${process.env.GMAIL_USER}>`,
                to: student.email,
                subject: `Absence Notification – ${student.name} (${date})`,
                text: body,
            });
            results.push({ studentId: student.id, success: true });
        } catch (error) {
            results.push({ studentId: student.id, success: false, error: error.message });
        }
    }

    return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ results }),
    };
};
