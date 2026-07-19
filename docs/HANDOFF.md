# Rinse n Repeat — Launch Handoff (2026-07-19)

The site is **live in production** at **https://rnrexterior.com** with a real booking database.

## For Michael

- **Your website:** https://rnrexterior.com — customers can book online 24/7.
- **Your appointment manager:** https://rnrexterior.com/admin (also linked as "Owner login" in the site footer).
- **Your login:** email `Mic@Siracki.com`. Damara has your temporary password — **change it after first sign-in** (sign in → we'll add a password-change link; until then, ask Damara to reset it from the Supabase dashboard if needed).
- Every online booking arrives as **Pending**. Open the calendar, tap the booking, and hit **Confirm** once you've called the customer. You can also add walk-up/door-to-door jobs with **Add**.

## For Damara (ops reference)

| Thing | Where |
| --- | --- |
| Vercel project | `rinse-and-repeat` (teamboots) — static, Root Directory `site/`, no build step |
| Domain | `rnrexterior.com` + `www`, registered via Vercel (renews Jul 2027, $11.25/yr) |
| Supabase project | `Rinse-N-Repeat`, ref `rpgyfiqiuaxyocjrhjgm`, us-east-1, team-boots org |
| Schema | `supabase/migrations/0001_init.sql` (applied 2026-07-19 via CLI) |
| Tenant | `rinse-n-repeat`; Michael's user `fb82a5bc-dfee-47e0-bca8-45088d666236` is sole owner |
| Credentials | Local file `.rnr-secrets` next to the repo checkout (DB password + Michael's temp password). **Not in git.** DB password is resettable from the Supabase dashboard. |
| Deploy | The Vercel project is git-connected: **merging to `main` auto-deploys production**; branch pushes create previews. Project Root Directory is set to `site` (set 2026-07-19 — a merge before this setting existed built the repo root and 404'd the domain for ~4 minutes). CLI deploys (`vercel deploy --prod`) must now run from the **repo root**, not `site/`. |

## Security model (as shipped, verified live)

- RLS on every table; anon role has **zero** table access (verified: `42501` on all three tables).
- Public booking goes only through the validated `book_appointment` RPC (insert-only, pending status).
- Owner CRUD is scoped by `is_member(tenant_id)` in the database — client bugs cannot leak data.

## Known good / known limitations

- ✅ End-to-end verified 2026-07-19: online booking → DB row → visible on Michael's calendar → Confirm persists.
- ⚠️ In-browser Babel transpile (console notice, slightly slower first paint). Fine for launch; move to a Vite build later if it bothers anyone.
- ⚠️ Calendar live-updates across devices need Realtime replication enabled on `appointments` (Supabase → Database → Replication). Without it, the calendar refreshes on each action but not from other devices in real time.
- ⚠️ No password-change UI in the admin yet — password resets go through the Supabase dashboard (Authentication → Users → Mic@Siracki.com → Send password recovery).
