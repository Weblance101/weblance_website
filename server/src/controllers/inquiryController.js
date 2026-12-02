import { sendInquiryEmails } from '../services/emailService.js';

export async function createInquiry(req, res, next) {
  try {
    const {
      name,
      business,
      email,
      phone,
      service,
      budget,
      message
    } = req.body || {};

    if (!name || !email || !service || !message) {
      return res.status(400).json({
        message: 'Please complete all required fields.'
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        message: 'Please provide a valid email address.'
      });
    }

    if (String(message).trim().length < 10) {
      return res.status(400).json({
        message: 'Please provide at least 10 characters of project details.'
      });
    }

    const inquiry = {
      name,
      business,
      email,
      phone,
      service,
      budget,
      message,
      createdAt: new Date()
    };

    await sendInquiryEmails(inquiry);

    return res.status(200).json({
      message: 'Inquiry submitted successfully.'
    });

  } catch (error) {
    next(error);
  }
}