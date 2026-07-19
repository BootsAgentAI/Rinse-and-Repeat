# Rinse n Repeat — website (Vercel-ready)

Static marketing site + **owner Appointment Manager** for Rinse n Repeat
Exterior Services. Public single-page site (Home, Services, Projects, Reviews,
online Booking) plus `admin.html` — a login-gated calendar where the owner
manages appointments.

**Two modes** (set in `config.js`):
- **Demo** (default) — bookings + calendar live in this browser; owner login is
  the `adminPasscode` (`rnr2025`). Great for trying it out.
- **Production (multi-tenant)** — add your Supabase URL + anon key and it becomes
  a real multi-business platform with email/password auth and database-enforced
  data isolation. See `../supabase/README.md`.

## Deploy to Vercel
This folder is a **static site** — no build step required.

1. Push this `site/` folder to the repo root (or set it as the Vercel
   **Root Directory**): https://github.com/BootsAgentAI/Rinse-and-Repeat
2. In Vercel: **Framework Preset = Other**, **Build Command = (none)**,
   **Output Directory = `.`**. Deploy.
3. Point **rnrexterior.com** at the Vercel project (Settings → Domains).

Locally: any static server works — e.g. `npx serve site` — then open the URL.

## Files
- `index.html` — entry; loads React + Babel + Lucide from CDN, then the app scripts.
- `styles.css` — flattened brand tokens (colors, type, spacing, radius, shadows, motion) + Google Fonts import. **Generated from the design system's `tokens/`** — edit tokens there and re-flatten if the brand changes.
- `_ds_bundle.js` — compiled Rinse n Repeat component library (Button, Card, ServiceCard, ReviewCard, …). Snapshot from the design system; re-copy if components change.
- `data.js` — all site copy, services, reviews, and **contact details** (phone, email). Edit here to update content.
- `app.jsx`, `chrome.jsx`, `home.jsx`, `services.jsx`, `projects.jsx`, `reviews.jsx`, `booking.jsx` — the public pages. In-browser Babel transpiles them (a console note is expected).
- `admin.html` + `calendar.jsx` + `auth.jsx` — the owner Appointment Manager (calendar, create/edit/status, login + business onboarding). Linked from the footer ("Owner login").
- `config.js` — Supabase keys, `tenantSlug`, and demo passcode.
- `store.js` — data-access layer (one API over Supabase or localStorage).
- `assets/` — `logo.png` (light surfaces), `logo-dark.png` (dark nav/footer), `photos/` (before/after work).

## Swapping the logo
Replace `assets/logo.png` (black + orange, for light backgrounds) and
`assets/logo-dark.png` (white + orange, for the black nav/footer) with your
final files, keeping the same names — or an SVG, updating the `<img src>` in
`chrome.jsx` (two spots) and `index.html`'s favicon.

## Production hardening (optional)
In-browser Babel is fine for launch but transpiles on every load. To remove it,
move the JSX into a Vite/Next build and import the components directly. The
markup, styles, and data files carry over unchanged.

Built by Boots On The Ground AI · bootsagentai.com
