# 🌐 Designfolio API Documentation

This site uses Vercel serverless functions for backend operations. All endpoints are secured, rate-limited, and validate input.

---

## 🔐 Security Overview

- **Rate Limiting**: 5 requests/hour per IP via Upstash Redis (sliding window).
- **Spam Protection**: Honeypot field (`bot-field`) silently blocks bots.
- **Input Sanitization**: All text passed through `isomorphic-dompurify`.
- **IP Detection**: Uses `x-forwarded-for` header.
- **Fail-Open**: If Redis is unreachable, requests proceed (graceful degradation).

---

## 📨 `/api/contact` – Contact Form Handler

Handles client messages and delivers them via Resend.

### POST `/api/contact`

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Love your work! Let's collaborate.",
  "bot-field": "" // honeypot — must be empty
}
```

**Validation Rules**:
- `name`, `email`, `message`: required, non-empty.
- `email`: valid format.
- `bot-field`: must be empty or missing (bots fill it).
- Max 5 submissions/hour per IP.

**Success Response** (`200 OK`):
```json
{ "success": true }
```

**Error Responses**:
- `400 Bad Request`: Missing fields or invalid email.
- `405 Method Not Allowed`: Non-POST request.
- `429 Too Many Requests`: Rate limit exceeded.
- `500 Internal Server Error`: Email send failed.

**Emails Sent**:
1. **To Designer**: `DESIGNER_EMAIL` with full message.
2. **To User**: Auto-confirmation (if no error).

**Curl Example**:
```bash
curl -X POST https://designfolio.com/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Smith",
    "email": "jane@design.co",
    "message": "Can you design a logo?",
    "bot-field": ""
  }'
```

---

## 💳 `/api/checkout` – Stripe Checkout Session

Creates a Stripe Checkout session for print purchases.

### POST `/api/checkout`

**Request Body**:
```json
{
  "items": [
    {
      "name": "Neon Dreams Print",
      "image": "https://designfolio.com/images/neon-print.jpg",
      "price": 45,
      "quantity": 1
    }
  ]
}
```

**Validation**:
- `items`: required, non-empty array.
- Each item: `name`, `image`, `price`, `quantity` required.

**Success Response** (`200 OK`):
```json
{ "sessionId": "cs_test_a1..." }
```

**Error Responses**:
- `400 Bad Request`: Invalid or missing items.
- `405 Method Not Allowed`: Non-POST.
- `500 Internal Server Error`: Stripe API failure.

**Redirects**:
- `success_url`: `/success?session_id={CHECKOUT_SESSION_ID}`
- `cancel_url`: `/gallery`

**Curl Example**:
```bash
curl -X POST https://designfolio.com/api/checkout \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {
        "name": "Urban Pulse Poster",
        "image": "https://designfolio.com/images/urban-poster.jpg",
        "price": 35,
        "quantity": 2
      }
    ]
  }'
```

---

## 🧪 Health Checks

Both endpoints are tested in CI/CD and monitored:

- **Contact Health**: Simulate valid POST to `/api/contact` → expect `200`.
- **Checkout Health**: POST valid items → expect `200` + `sessionId`.
- **Dependencies**: Upstash Redis and Resend connectivity verified.

Use `/api/contact` as a lightweight heartbeat.