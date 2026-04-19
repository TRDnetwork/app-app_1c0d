# 📨 Designfolio Email Setup Guide

This guide walks you through setting up transactional email for your portfolio site using **Resend** and **Vercel**.

---

## 1. Get Your Resend API Key

1. Go to [https://resend.com](https://resend.com) and sign up or log in.
2. Navigate to **API Keys** and create a new API key (e.g., `resend_api_key_designfolio`).
3. Copy the key (it will look like `re_abc123...`).

> 🔐 Never commit this key to Git. It's a secret.

---

## 2. Set Environment Variables in Vercel

In your Vercel project dashboard:

1. Go to **Settings > Environment Variables**.
2. Add the following variables:

| Key                | Value                        |
|--------------------|------------------------------|
| `RESEND_API_KEY`   | `re_abc123...` (your key)    |
| `DESIGNER_EMAIL`   | `you@yourdomain.com`         |

> ✅ Use `RESEND_API_KEY`, NOT `VITE_RESEND_API_KEY` — the latter would expose it to the browser.

---

## 3. Verify Your Sending Domain (Critical!)

1. In Resend dashboard, go to **Domains**.
2. Click **Add Domain** and enter your domain (e.g., `designfolio.com`).
3. Add the DNS records (TXT and CNAME) to your domain provider.
4. Wait for verification (usually <10 mins).

> ⚠️ Unverified domains use `onboarding@resend.dev` as sender — emails may land in spam.

---

## 4. Frontend Integration

Your contact form should `POST` to `/api/contact`:

```ts
await fetch('/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    message: 'Love your work!',
    'bot-field': '' // honeypot
  })
});
```

> ❌ Do NOT import Resend or email logic on the client.  
> ✅ All email logic is server-side in `api/contact.ts`.

---

## 5. Test the Flow

1. Submit the contact form.
2. Check:
   - You received the notification email.
   - The user got a confirmation.
   - Vercel logs show 200 OK.
   - Resend dashboard shows the sent emails.

---

## 6. Monitor & Maintain

- **Resend Dashboard**: Track delivery, opens, errors.
- **Vercel Logs**: Debug failed sends.
- **Rate Limiting**: Max 5 messages/hour per IP (via Upstash Redis).
- **Spam Protection**: Honeypot field (`bot-field`) silently blocks bots.

---

✅ Done! Your portfolio now securely delivers messages and confirms receipt — no client-side secrets, no spam, no hassle.