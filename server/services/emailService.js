import nodemailer from 'nodemailer';
import { config } from '../config/env.js';

function isSmtpConfigured() {
  return Boolean(
    config.smtp.user &&
      config.smtp.pass &&
      config.smtp.pass !== 'your_gmail_app_password_here'
  );
}

export async function sendContactEmail({ name, email, subject, message }) {
  if (!isSmtpConfigured()) {
    console.info('[EmailService] SMTP not configured — logging contact submission locally:', {
      name,
      email,
      subject,
      timestamp: new Date().toISOString(),
    });
    return {
      delivered: false,
      mode: 'logged',
      message: 'Message received! (Email relay is in local dev mode — configure SMTP credentials in server/.env for live delivery.)',
    };
  }

  const transporter = nodemailer.createTransport({
    host: config.smtp.host,
    port: config.smtp.port,
    secure: config.smtp.secure,
    auth: {
      user: config.smtp.user,
      pass: config.smtp.pass,
    },
  });

  const htmlBody = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #080B14; color: #F8FAFC; padding: 28px; border-radius: 12px; border: 1px solid #1E293B;">
      <h2 style="margin-top: 0; color: #00D4FF;">New Portfolio Contact Message</h2>
      <p style="color: #94A3B8; margin-bottom: 20px;">You received a new inquiry from your developer portfolio.</p>
      <div style="background: #101625; padding: 16px; border-radius: 8px; margin-bottom: 16px;">
        <p style="margin: 6px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p style="margin: 6px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p style="margin: 6px 0;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
      </div>
      <div style="background: #151E30; padding: 16px; border-radius: 8px; white-space: pre-wrap; line-height: 1.6;">
        ${escapeHtml(message)}
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: `"Portfolio Contact" <${config.smtp.user}>`,
    to: config.contactReceiverEmail,
    replyTo: email,
    subject: `[Portfolio] ${subject}`,
    text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
    html: htmlBody,
  });

  return {
    delivered: true,
    mode: 'smtp',
    message: 'Thank you! Your message has been sent successfully.',
  };
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
