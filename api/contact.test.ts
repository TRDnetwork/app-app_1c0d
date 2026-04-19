import { describe, it, expect, vi } from 'vitest';
import { VercelRequest, VercelResponse } from '@vercel/node';
import { Resend } from 'resend';
import rateLimit from 'api/rate-limit';
import handler from './contact';

// Mock external dependencies
vi.mock('resend');
vi.mock('api/rate-limit');
vi.mock('isomorphic-dompurify', () => ({
  default: {
    sanitize: (str: string) => str.trim(),
  },
}));

// Mock email templates
vi.mock('src/emails/contact-notification', () => ({
  default: ({ name, email, message }: any) => `<div>${name}${email}${message}</div>`,
}));
vi.mock('src/emails/contact-confirmation', () => ({
  default: ({ name }: any) => `<div>Hi ${name}</div>`,
}));

describe('Contact API Route', () => {
  it('returns 405 for non-POST requests', async () => {
    const req = { method: 'GET' } as VercelRequest;
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    } as unknown as VercelResponse;

    await handler(req, res);

    expect(res.status).toHaveBeenCalledWith(405);
    expect(res.json).toHaveBeenCalledWith({ error: 'Method not allowed' });
  });

  it('blocks requests with honeypot field', async () => {
    const req = {
      method: 'POST',
      body: { 'bot-field': 'spam' },
      headers: {},
    } as unknown as VercelRequest;
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    } as unknown as VercelResponse;

    await handler(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ success: true });
  });

  it('returns 400 for missing required fields', async () => {
    const req = {
      method: 'POST',
      body: { name: '', email: '', message: '' },
      headers: {},
    } as unknown as VercelRequest;
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    } as unknown as VercelResponse;

    await handler(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: 'Missing required fields' });
  });

  it('returns 400 for invalid email format', async () => {
    const req = {
      method: 'POST',
      body: { name: 'John', email: 'invalid-email', message: 'Hello' },
      headers: {},
    } as unknown as VercelRequest;
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    } as unknown as VercelResponse;

    await handler(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: 'Invalid email format' });
  });

  it('enforces rate limiting', async () => {
    (rateLimit as vi.Mock).mockResolvedValue({ success: false });

    const req = {
      method: 'POST',
      body: { name: 'John', email: 'john@example.com', message: 'Hello' },
      headers: { 'x-forwarded-for': '127.0.0.1' },
    } as unknown as VercelRequest;
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    } as unknown as VercelResponse;

    await handler(req, res);

    expect(res.status).toHaveBeenCalledWith(429);
    expect(res.json).toHaveBeenCalledWith({ error: 'Too many requests' });
  });

  it('sends emails successfully with valid data', async () => {
    (rateLimit as vi.Mock).mockResolvedValue({ success: true });
    (Resend as vi.Mock).mockImplementation(() => ({
      emails: {
        send: vi.fn().mockResolvedValue({}),
      },
    }));

    const req = {
      method: 'POST',
      body: { name: 'John', email: 'john@example.com', message: 'Hello' },
      headers: { 'x-forwarded-for': '127.0.0.1' },
    } as unknown as VercelRequest;
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    } as unknown as VercelResponse;

    await handler(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ success: true });
  });

  it('returns 500 when email sending fails', async () => {
    (rateLimit as vi.Mock).mockResolvedValue({ success: true });
    (Resend as vi.Mock).mockImplementation(() => ({
      emails: {
        send: vi.fn().mockRejectedValue(new Error('SMTP error')),
      },
    }));

    const req = {
      method: 'POST',
      body: { name: 'John', email: 'john@example.com', message: 'Hello' },
      headers: { 'x-forwarded-for': '127.0.0.1' },
    } as unknown as VercelRequest;
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    } as unknown as VercelResponse;

    await handler(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: 'Failed to send message' });
  });
});