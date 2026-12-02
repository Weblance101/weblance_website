
import nodemailer from 'nodemailer';

export async function sendInquiryEmails(inquiry) {
  const {
    EMAIL_HOST,
    EMAIL_PORT,
    EMAIL_USER,
    EMAIL_PASS,
    BUSINESS_EMAIL
  } = process.env;

  if (!EMAIL_HOST || !EMAIL_USER || !EMAIL_PASS || !BUSINESS_EMAIL) {
    throw new Error('Email SMTP configuration is incomplete.');
  }

  const transporter = nodemailer.createTransport({
    host: EMAIL_HOST,
    port: Number(EMAIL_PORT || 587),
    secure: Number(EMAIL_PORT || 587) === 465,
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_PASS
    }
  });

  // Notify Weblance
  await transporter.sendMail({
    from: EMAIL_USER,
    to: BUSINESS_EMAIL,
    replyTo: inquiry.email,
    subject: `New Weblance Inquiry - ${inquiry.service}`,
    text: `
New website inquiry received!

Name: ${inquiry.name}
Business: ${inquiry.business || '-'}
Email: ${inquiry.email}
Phone: ${inquiry.phone || '-'}
Service: ${inquiry.service}
Budget: ${inquiry.budget || '-'}

Project Details:
${inquiry.message}
    `
  });

  // Confirmation to customer
  await transporter.sendMail({
    from: EMAIL_USER,
    to: inquiry.email,
    subject: 'We received your Weblance inquiry',
    text: `Hi ${inquiry.name},

Thank you for contacting Weblance.

We have received your inquiry regarding ${inquiry.service}. Our team will review your requirements and contact you soon.

Think Digital. Build Smart. Grow Beyond.

Weblance`
  });
}
