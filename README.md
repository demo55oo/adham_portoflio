# adhammansour.com

Personal portfolio for Adham Mansour. Built on the [Magic UI Portfolio](https://github.com/magicuidesign/portfolio) template.

## Run locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact email

Without `RESEND_API_KEY`, the form opens the visitor’s mail app with the message filled in (to `adhammansour886@gmail.com`).

For server-side delivery, copy `.env.example` to `.env.local` (and set the same on Vercel):

- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL` (default: adhammansour886@gmail.com)
- `CONTACT_FROM_EMAIL` (needs verified Resend domain)

See `workers/email-forward/README.md` for Cloudflare Email Routing (`hello@adhammansour.com` → Gmail).

## Deploy

1. Push this repo when ready
2. Deploy to Vercel or Cloudflare (Workers / Pages with Next adapter)
3. Point `adhammansour.com` DNS at the host
4. Add Resend DNS + Cloudflare Email Routing

Do not push until Adham confirms.
