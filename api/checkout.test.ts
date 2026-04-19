import { describe, it, expect, vi } from 'vitest';
import { VercelRequest, VercelResponse } from '@vercel/node';
import { Stripe } from 'stripe';
import handler from './checkout';

vi.mock('stripe');

describe('Checkout API Route', () => {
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

  it('returns 400 when no items are provided', async () => {
    const req = {
      method: 'POST',
      body: {},
    } as unknown as VercelRequest;
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    } as unknown as VercelResponse;

    await handler(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: 'No items provided' });
  });

  it('returns 400 when items array is empty', async () => {
    const req = {
      method: 'POST',
      body: { items: [] },
    } as unknown as VercelRequest;
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    } as unknown as VercelResponse;

    await handler(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: 'No items provided' });
  });

  it('creates Stripe checkout session with valid items', async () => {
    const mockSession = { id: 'cs_test_123' };
    (Stripe as vi.Mock).mockImplementation(() => ({
      checkout: {
        sessions: {
          create: vi.fn().mockResolvedValue(mockSession),
        },
      },
    }));

    const req = {
      method: 'POST',
      body: {
        items: [
          {
            name: 'Neon Dreams Print',
            price: 45,
            quantity: 1,
            image: 'https://example.com/print.jpg',
          },
        ],
      },
      headers: { origin: 'https://designfolio.com' },
    } as unknown as VercelRequest;
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    } as unknown as VercelResponse;

    await handler(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ sessionId: 'cs_test_123' });
  });

  it('converts price to cents correctly in Stripe session', async () => {
    const createSpy = vi.fn().mockResolvedValue({ id: 'cs_test_123' });
    (Stripe as vi.Mock).mockImplementation(() => ({
      checkout: {
        sessions: {
          create: createSpy,
        },
      },
    }));

    const req = {
      method: 'POST',
      body: {
        items: [
          {
            name: 'Neon Dreams Print',
            price: 45.99,
            quantity: 2,
            image: 'https://example.com/print.jpg',
          },
        ],
      },
      headers: { origin: 'https://designfolio.com' },
    } as unknown as VercelRequest;
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    } as unknown as VercelResponse;

    await handler(req, res);

    const createCall = createSpy.mock.calls[0][0];
    expect(createCall.line_items[0].price_data.unit_amount).toBe(4599);
    expect(createCall.line_items[0].quantity).toBe(2);
  });

  it('returns 500 when Stripe session creation fails', async () => {
    (Stripe as vi.Mock).mockImplementation(() => ({
      checkout: {
        sessions: {
          create: vi.fn().mockRejectedValue(new Error('Stripe error')),
        },
      },
    }));

    const req = {
      method: 'POST',
      body: {
        items: [
          {
            name: 'Neon Dreams Print',
            price: 45,
            quantity: 1,
            image: 'https://example.com/print.jpg',
          },
        ],
      },
    } as unknown as VercelRequest;
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    } as unknown as VercelResponse;

    await handler(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: 'Failed to create checkout session' });
  });
});