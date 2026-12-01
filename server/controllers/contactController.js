import { sendContactEmail } from '../services/emailService.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeInput(value) {
  return typeof value === 'string' ? value.trim() : '';
}

export async function submitContactForm(req, res, next) {
  try {
    const name = sanitizeInput(req.body?.name);
    const email = sanitizeInput(req.body?.email);
    const subject = sanitizeInput(req.body?.subject);
    const message = sanitizeInput(req.body?.message);
    const website = sanitizeInput(req.body?.website); // honeypot field

    if (website) {
      return res.status(200).json({
        success: true,
        message: 'Thank you! Your message has been received.',
      });
    }

    const errors = {};
    if (name.length < 2 || name.length > 80) {
      errors.name = 'Please enter your name (2–80 characters).';
    }
    if (!EMAIL_REGEX.test(email) || email.length > 120) {
      errors.email = 'Please provide a valid email address.';
    }
    if (subject.length < 3 || subject.length > 150) {
      errors.subject = 'Please enter a subject (3–150 characters).';
    }
    if (message.length < 10 || message.length > 3000) {
      errors.message = 'Please enter a message (10–3000 characters).';
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Please fix the highlighted validation errors.',
        errors,
      });
    }

    const result = await sendContactEmail({ name, email, subject, message });

    return res.status(200).json({
      success: true,
      mode: result.mode,
      message: result.message,
    });
  } catch (error) {
    console.error('[ContactController] Failed to process contact message:', error.message);
    return next(error);
  }
}
