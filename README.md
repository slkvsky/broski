# Broski Detailing

Website for Broski Detailing, a mobile car detailing service in Wuppertal: [broskidetailing.de](https://broskidetailing.de).

## Stack

- React 19 + Vite, Tailwind CSS 4, React Router
- GSAP for the scroll-driven video section
- Hosted on Vercel; `api/send-request.js` is a Vercel serverless function that relays all form submissions (Kalkulator, Kontakt, B2B) as email via [Resend](https://resend.com)

## Development

```bash
npm install
npm run dev      # Vite dev server (frontend only, /api is not served)
npm run lint     # oxlint
npm run build    # production build into dist/
```

To test form submissions locally, run `vercel dev`, which serves the `/api` function as well.

## Environment variables

Set these in Vercel (Project → Settings → Environment Variables), or in `.env.local` for `vercel dev`. See `.env.example`.

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | yes | Resend API key used by `api/send-request.js` |
| `RESEND_FROM_EMAIL` | no | Verified sender, e.g. `Broski Detailing <noreply@broskidetailing.de>`. Falls back to Resend's sandbox sender. |

## Project structure

- `src/pages/` holds one component per route. Page titles, descriptions and canonical URLs live in `src/components/RouteMeta.jsx`.
- `src/components/` holds the page sections and shared UI.
- `src/data/` holds services and prices, FAQ entries and car makes. Prices are edited in `src/data/services.js`.
- `public/` holds static assets, `robots.txt` and `sitemap.xml`. Add new routes to the sitemap.

## Legal pages

Impressum and Datenschutz are in `src/pages/`. If you add a third-party service (analytics, embeds, a new form backend), update the privacy policy too.
