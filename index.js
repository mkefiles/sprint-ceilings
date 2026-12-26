require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');

const app = express();
const port = 3000;

/* DESC: Load static files */
app.use(express.static('public'));

/* DESC: Middleware to parse form-data */
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

/* DESC: Configure NodeMailer transporter */
/* NOTE: `secure` is `true` for 465, `false` for 587 */
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: true,
    authMethod: "LOGIN",
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
    tls: {
        rejectUnauthorized: false,
    },
});

app.post('/contact', async (req, res) => {
    const { name, email, phone, message } = req.body;

    /* DESC: Simple validation */
    if (!name || !email || !phone || !message) {
        return res.status(400).send("All fields are required.");
    }

    try {
        await transporter.sendMail({
            from: `"Website Contact" <${process.env.SMTP_USER}>`,
            to: process.env.RECEIVER_EMAIL,
            replyTo: email,
            subject: `Contact Form Submission From ${name}`,
            text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        });

        // res.status(200).send('Message sent successfully!');
        res.status(200).json({ ok: true });
    } catch (error) {
        const today = new Date();
        console.error(`ERROR - [${today}]:\n${err}`);
        // res.status(500).send("Failed to send message.");
        res.status(500).json({ error: "Could not send email" });
    }
});

/* DESC: Listen on all interfaces (required for proxying) */
/* NOTE: This is a requirement set out by the Hosting.com article */
/* https://kb.hosting.com/docs/how-to-deploy-a-nodejs-application-on-enhance */
app.listen(port, '0.0.0.0', () => {
    console.log(`App running on port ${port}`);
});