# Rinse n Repeat — multi-tenant backend (Supabase)

Turn the site from a single-business demo into a real **multi-tenant platform**:
every student runs their own business ("tenant") with their own login, and the
database — not the app — guarantees one student can never see another's data.

## Architecture

```
Public visitor ─▶ index.html (booking form)
                     │  rpc: book_appointment(slug, …)   ← anon, validated, insert-only
                     ▼
                 ┌─────────── Supabase Postgres ───────────┐
Owner (student) ─▶ admin.html ─▶ auth (email/password)      │
                     │  RLS-scoped SELECT/INSERT/UPDATE/DELETE
                     ▼            on appointments WHERE is_member(tenant_id)
                 tenants ── memberships ── appointments
                 └──────────────────────────────────────────┘
```

- **`tenants`** — one row per business.
- **`memberships`** — links a Supabase auth user to a tenant with a role (`owner`/`staff`). This is the sole authority for who can touch which data.
- **`appointments`** — every row carries `tenant_id`.

## Security model (fail-closed)

- **RLS is ON for every table.** With no matching policy, access is *denied* by default.
- **Tenant isolation lives in the database.** Owners can only read/write appointments for tenants they belong to (`is_member(tenant_id)`), enforced by policies — a client bug cannot leak data across businesses.
- **The public role (`anon`) has zero table access.** The booking page reaches the DB only through two narrow, validated `SECURITY DEFINER` RPCs: `book_appointment` (insert one pending appointment) and `get_tenant_public` (name/phone for the header). It cannot list, read, or edit anything.
- **Helper functions** are `SECURITY DEFINER` with `search_path = ''` and fully-qualified names, so they can't be hijacked and don't recurse through RLS.
- **Least privilege grants:** authenticated users get table CRUD (gated by RLS); anon gets only the two RPCs.
- `auth.uid()` is wrapped in a scalar sub-select inside policies so Postgres evaluates it once per query (perf).

> The demo `adminPasscode` in `config.js` is **not** security — it only gates the browser-only demo. In production, real security is Supabase Auth + RLS.

## One-time setup

1. Create a project at [supabase.com](https://supabase.com). Copy the **Project URL** and **anon/publishable key** (Settings → API).
2. Open **SQL Editor**, paste `migrations/0001_init.sql`, and run it. (Re-runnable — it's idempotent.)
3. In **Authentication → Providers**, enable **Email**. For a smoother student experience you may turn off email confirmation (Authentication → Settings) while testing.
4. In `site/config.js`, set `supabaseUrl`, `supabaseAnonKey`, and this business's `tenantSlug`. Redeploy.
5. (Optional) Enable Realtime for the `appointments` table (Database → Replication) so the calendar updates live across devices.

## Onboarding a student (new tenant)

Each student gets their own site + business in minutes:

1. They open `admin.html` → **Create an account** (email + password).
2. On first sign-in they're prompted to **Set up your business** (name, booking slug, phone, area). This calls `create_tenant`, which creates their tenant and owner membership atomically.
3. Set that student's deployment's `config.tenantSlug` to the slug they chose, so their public booking form files bookings into their tenant.

To add a teammate (staff) to an existing business, insert a `memberships` row for their `user_id` with role `staff` (do this from the Supabase dashboard for now; a proper invite flow is a good next feature).

## Verifying isolation (recommended test)

1. Create two accounts, each with its own tenant.
2. Book an appointment under each.
3. Confirm each owner sees **only** their own appointments. Try querying the other tenant's rows from the browser console — RLS returns nothing.

## Schema reference

`appointments`: `id, tenant_id, customer_name, phone, email, service,
property_type ('Residential'|'Commercial'), scheduled_date, time_window,
address, details, status ('pending'|'confirmed'|'completed'|'cancelled'),
source ('admin'|'online'), created_at, updated_at`.

## Roadmap ideas
- Staff-invite flow (email invite → membership).
- Email/SMS confirmations to customers (Supabase Edge Function + Resend/Twilio).
- Per-tenant service catalog & pricing.
- Owner-configurable availability / time-slot capacity.
