import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
    },
});

// Send a single email
app.post('/api/send-email', async (req, res) => {
    const { studentName, studentEmail, date, rollNumber, className, includeRemarks } = req.body;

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
        res.json({ success: true, message: 'Email sent successfully' });
    } catch (error) {
        console.error('Email error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Send bulk emails
app.post('/api/send-bulk-emails', async (req, res) => {
    const { students, date, includeRemarks } = req.body;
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

    res.json({ results });
});

app.listen(PORT, () => {
    console.log(`📧 Email server running on http://localhost:${PORT}`);
});
