# Rinse n Repeat — Production Launch Design

**Date:** 2026-07-19
**Decision:** "Wire up what exists" — take the design-system's shipped `site/` demo live for Michael Siracki's real business, with the smallest possible blast radius. No rebuild, no rewrite.

## What this is

The Rinse n Repeat design system zip shipped a complete static site (marketing pages + public booking form + owner Appointment Manager) with two runtime modes selected in `site/config.js`: a browser-localStorage demo, and a production mode backed by Supabase (email/password auth + RLS-isolated Postgres). This launch activates production mode.

## Architecture (unchanged from the shipped design)

```
Public visitor ─▶ index.html booking form
                    │ rpc: book_appointment(slug, …)   ← anon, validated, insert-only
                    ▼
                Supabase Postgres (project rpgyfiqiuaxyocjrhjgm)
Owner (Michael) ─▶ admin.html ─▶ email/password auth
                    │ RLS-scoped CRUD on appointments WHERE is_member(tenant_id)
                    ▼
                tenants ── memberships ── appointments
```

- **Hosting:** Vercel project `rinse-and-repeat` (teamboots), static, Root = `site/`, no build step. Domain `rnrexterior.com` (+ www), registered through Vercel.
- **Backend:** Supabase project `Rinse-N-Repeat` (ref `rpgyfiqiuaxyocjrhjgm`, us-east-1), schema from `supabase/migrations/0001_init.sql` — RLS on every table, anon has zero table access, public surface is two validated SECURITY DEFINER RPCs.
- **Tenant:** single tenant `rinse-n-repeat`; Michael's auth user is its sole `owner` membership, seeded at launch (no self-signup flow needed).

## Changes made beyond configuration

1. `site/config.js` — real Supabase URL + anon (publishable) key. The demo passcode field is inert in production mode.
2. `site/_ds_bundle.js` — removed one premature `ReactDOM.createRoot(...).render(App)` line that the bundler had carried over from the ui-kit. It fired before the screen globals existed, spamming React "invalid type" console errors and double-mounting the root. The site's own `app.jsx` owns the render.

## Verification performed (2026-07-19, live production)

- Public booking submitted end-to-end → row in `appointments` with `status='pending'`, `source='online'`; confirmation screen shown.
- Owner login as Michael → "Live database" badge, booking visible on calendar; Confirm action persisted `status='confirmed'` to Postgres.
- Anon REST access to `appointments`, `tenants`, `memberships` all return `42501 permission denied` (fail-closed confirmed).
- Console clean after the bundle fix (only the expected in-browser Babel notice).
- Test booking deleted after verification.

## Out of scope (future ideas, from the shipped README)

- Vite/Next build to remove in-browser Babel (markup/styles/data carry over unchanged).
- Realtime replication on `appointments` for cross-device live calendar updates.
- Staff-invite flow; email/SMS booking confirmations; per-tenant service catalog.
