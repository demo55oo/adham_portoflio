# Domain email → Adham's inbox

Two pieces, both on Cloudflare for `adhammansour.com`:

## 1. Email Routing (recommended)

In Cloudflare Dashboard → Email → Email Routing:

1. Enable Email Routing for `adhammansour.com`
2. Add destination: `adhammansour886@gmail.com` (verify the Gmail link)
3. Create routes:
   - `hello@adhammansour.com` → Gmail
   - `contact@adhammansour.com` → Gmail (optional)

No Worker required for simple forwarding.

## 2. Contact form (this site)

`POST /api/contact` uses Resend to send form submissions to `CONTACT_TO_EMAIL`.

1. Create a Resend account and API key
2. Add domain `adhammansour.com` in Resend and copy the DNS records into Cloudflare
3. Set env vars from `.env.example` on the host (Vercel / Cloudflare Workers)

Until Resend DNS is verified, the form returns 503 and visitors can still use `mailto:hello@adhammansour.com` once Email Routing is live.
