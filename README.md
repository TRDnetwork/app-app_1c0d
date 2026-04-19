# Designfolio – Freelance Designer Portfolio

A sleek, modern portfolio site for a freelance designer to showcase projects, sell limited-edition prints via Stripe, and receive client messages through a secure contact form.

## ✨ Features

- **Responsive Project Gallery**: Masonry grid with hover effects, filtering, and modal previews.
- **Print Store with Stripe Checkout**: Add items to cart, view cart summary, and securely purchase prints.
- **Contact Form with Anti-Spam Protection**:
  - Honeypot field to trap bots.
  - Rate limiting (5 submissions/hour/IP) via Upstash Redis.
  - Input sanitization using `isomorphic-dompurify`.
  - Email delivery via Resend with confirmation auto-reply.
- **Dark-Mode-First UI**: Elegant glassmorphism, animated gradient layers, and bold typography.
- **Performance Optimized**: Lazy-loaded images, zero external blocking JS, fast Vercel deployment.
- **Accessibility & Security Focused**: Semantic HTML, ARIA labels, secure headers, and input validation.

## 🛠 Tech Stack

| Layer        | Technology                             |
|------------|----------------------------------------|
| Frontend   | React, Vite, Tailwind CSS, Framer Motion |
| Styling    | Tailwind CSS, Space Grotesk + Inter fonts |
| Animation  | Framer Motion                          |
| Backend    | Vercel Serverless Functions            |
| Email      | Resend                                 |
| Rate Limit | Upstash Redis                          |
| Payments   | Stripe.js (client) + Stripe API (serverless) |
| Hosting    | Vercel (Serverless Edge Functions)     |
| Monitoring | Vercel Logs, Sentry, PostHog, Resend Dashboard |

## 📦 Setup Instructions

### 1. Clone & Install

```bash
git clone https://github.com/your-username/designfolio.git
cd designfolio
npm install
```

### 2. Environment Variables

Create a `.env` file in the root:

```env
VITE_STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
RESEND_API_KEY=re_...
DESIGNER_EMAIL=you@designfolio.com
UPSTASH_REDIS_REST_URL=https://...
UPSTASH_REDIS_REST_TOKEN=...
```

> 💡 **Note**: Only `VITE_STRIPE_PUBLIC_KEY` is exposed to the browser. All other secrets are used server-side in Vercel.

### 3. Deploy to Vercel

```bash
vercel
```

Or connect your GitHub repo to Vercel and ensure environment variables are set in the project dashboard.

## 🧭 Usage Guide

### Browse Projects
- Visit `/` to see the hero and gallery.
- Click any project to view details (modal coming soon).
- Filter by category: Branding, Illustration, UI/UX, etc.

### Purchase Prints
1. Click "Add to Cart" on any print.
2. Press `Cmd+C` (or click cart button) to open cart.
3. Click "Checkout" to create a Stripe session.
4. Complete payment on Stripe’s secure page.
5. Redirected to success or back to gallery on cancel.

### Contact the Designer
- Fill out the form on the **Contact** section.
- Honeypot and rate limiting protect against spam.
- You’ll receive a confirmation email; the designer gets a formatted notification.

## 🌐 API Endpoints

| Method | Path           | Description                         |
|-------|----------------|-------------------------------------|
| POST  | `/api/contact` | Send message via Resend. Rate limited. |
| POST  | `/api/checkout`| Create Stripe Checkout session.     |

See [API.md](./docs/API.md) for full request/response specs.

## 📁 Folder Structure

```
designfolio/
├── api/
│   ├── contact.ts        # Handle contact form
│   └── checkout.ts       # Create Stripe session
├── src/
│   ├── components/       # Reusable UI
│   ├── emails/           # Resend HTML templates
│   └── lib/              # Utilities (auth stub)
├── public/               # Static assets
├── index.html            # Main entry (React + Babel inline)
├── styles.css            # Custom animations
└── vite.config.js        # Vite setup (if migrated)
```

> ⚠️ **Note**: Current implementation uses inline React in `index.html` for rapid prototyping. For production, migrate to Vite + JSX.

## 🚀 Deployment Notes

- **Vercel Configuration**:
  - Runtime: Serverless (Node.js)
  - Memory: 1024 MB
  - Max Duration: 10s
  - No caching on `/api/*`
  - Secure headers enabled
- **Domain**: Set up and verify in Resend for trusted email delivery.
- **Health Checks**: `/api/contact` and `/api/checkout` tested in CI/CD.

## 🧪 Testing

Run unit and integration tests:

```bash
npm test
```

Includes:
- Contact form validation
- Rate limit simulation
- Honeypot trap test
- Stripe session creation mock

## 📈 Monitoring

- **Vercel Logs**: Debug serverless functions.
- **Sentry**: Catch frontend errors.
- **PostHog**: Track user interactions (cart adds, form submits).
- **Resend Dashboard**: Monitor email delivery and opens.
- **Upstash Console**: View rate limit stats and Redis health.

---

Built with ❤️ for visionary designers.  
**Designfolio** — Where creativity meets code.