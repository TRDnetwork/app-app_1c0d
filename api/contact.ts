import type { VercelRequest, VercelResponse } from '@vercel/node';
import { Resend } from 'resend';
import rateLimit from 'api/rate-limit';
import DOMPurify from 'isomorphic-dompurify';

const resend = new Resend(process.env.RESEND_API_KEY);
const CONTACT_RATE_LIMIT = 5; // 5 requests per hour per IP

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, message, 'bot-field': botField } = req.body;

  // Honeypot check
  if (botField) {
    // Silently succeed — likely a bot
    return res.status(200).json({ success: true });
  }

  // Validate required fields
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // Sanitize inputs
  const cleanName = DOMPurify.sanitize(name.trim());
  const cleanEmail = DOMPurify.sanitize(email.trim());
  const cleanMessage = DOMPurify.sanitize(message.trim());

  if (!cleanName || !cleanEmail || !cleanMessage) {
    return res.status(400).json({ error: 'Invalid input data' });
  }

  if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  // Rate limiting
  const clientIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  const { success: isNotRateLimited } = await rateLimit({
    key: `contact_${clientIp}`,
    limit: CONTACT_RATE_LIMIT,
    window: 3600, // 1 hour
  });

  if (!isNotRateLimited) {
    return res.status(429).json({ error: 'Too many requests' });
  }

  try {
    // Send notification to designer
    await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: process.env.DESIGNER_EMAIL || 'designer@designfolio.com',
      subject: `New Message from ${cleanName} — Designfolio`,
      html: await import('src/emails/contact-notification').then((m) =>
        m.default({ name: cleanName, email: cleanEmail, message: cleanMessage })
      ),
    });

    // Optionally send confirmation to user
    await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: cleanEmail,
      subject: 'We Received Your Message — Designfolio',
      html: await import('src/emails/contact-confirmation').then((m) =>
        m.default({ name: cleanName })
      ),
    });

    return res.status(200).json({ success: true });
  } catch (error: any) {
    console.error('Email sending failed:', error);
    return res.status(500).json({ error: 'Failed to send message' });
  }
}