/* Rinse n Repeat — runtime config.
 *
 * DEMO MODE (default): leave supabaseUrl/anon blank. Bookings + the Appointment
 *   Manager use this browser's storage. Owner login uses `adminPasscode`.
 *
 * PRODUCTION (multi-tenant): paste your Supabase Project URL + anon (publishable)
 *   key. See supabase/README.md. Each business is a tenant; `tenantSlug` is which
 *   business THIS public site belongs to (used by the booking form + header).
 *   Owners then sign in with real email/password and only ever see their own data.
 */
window.RNR_CONFIG = {
  supabaseUrl: 'https://rpgyfiqiuaxyocjrhjgm.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJwZ3lmaXFpdWF4eW9janJoamdtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ0OTE2NzYsImV4cCI6MjEwMDA2NzY3Nn0.s3xHkFVautV0xJx-4mlYD3rpv6zj9NcO7cf5UnfTW9Y',    // anon / publishable key (safe for the browser)
  tenantSlug: 'rinse-n-repeat', // this site's business slug (matches tenants.slug)
  adminPasscode: 'rnr2025'      // DEMO-only owner passcode; ignored in production
};
