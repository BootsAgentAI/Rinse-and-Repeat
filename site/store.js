/* ============================================================================
 * Rinse n Repeat — data access layer  (window.RNRStore)
 *
 * One typed-ish, documented API over two backends chosen from RNR_CONFIG:
 *   • supabase — production. Auth + Postgres with Row-Level Security. Every
 *                query is tenant-scoped by the database, not the client.
 *   • local    — zero-setup demo in this browser (single simulated tenant).
 *
 * Surfaces:
 *   Public booking page :  getTenantProfile(), book(payload)
 *   Owner dashboard     :  auth.*, getMyTenant(), createTenant(), list/create/
 *                          update/remove(), subscribe()
 *
 * Appointment shape (matches the DB columns 1:1):
 *   { id, tenant_id, customer_name, phone, email, service, property_type,
 *     scheduled_date, time_window, address, details, status, source,
 *     created_at, updated_at }
 * ========================================================================== */
(function () {
  'use strict';

  const cfg = window.RNR_CONFIG || {};
  const useRemote = Boolean(cfg.supabaseUrl && cfg.supabaseAnonKey);

  /** Normalise any thrown error to a short, safe code + message. */
  function toError(err) {
    const raw = (err && (err.message || err.error_description || err.msg)) || String(err);
    return new Error(raw);
  }

  /* ------------------------------------------------------------------ *
   * LOCAL backend — localStorage, single demo tenant, passcode "auth". *
   * ------------------------------------------------------------------ */
  function createLocalBackend() {
    const KEY = 'rnr_appointments';
    const SESSION = 'rnr_admin_session';
    const TENANT = { id: 'demo-tenant', slug: cfg.tenantSlug || 'demo', name: (window.RNR_DATA && window.RNR_DATA.brand.name) || 'Rinse n Repeat', phone: (window.RNR_DATA && window.RNR_DATA.brand.phone) || '', email: (window.RNR_DATA && window.RNR_DATA.brand.email) || '', area: (window.RNR_DATA && window.RNR_DATA.brand.area) || '' };
    const listeners = new Set();
    const emit = () => listeners.forEach((f) => { try { f(); } catch (_) {} });
    const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'id-' + Date.now() + '-' + Math.random().toString(36).slice(2));
    const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (_) { return []; } };
    const write = (all) => { localStorage.setItem(KEY, JSON.stringify(all)); emit(); };

    window.addEventListener('storage', (e) => { if (e.key === KEY) emit(); });

    return {
      mode: 'local',
      async getTenantProfile() { return { name: TENANT.name, phone: TENANT.phone, email: TENANT.email, area: TENANT.area }; },
      async book(p) {
        const rec = Object.assign({ id: uid(), tenant_id: TENANT.id, status: 'pending', source: 'online', created_at: new Date().toISOString(), updated_at: new Date().toISOString() }, p);
        const all = read(); all.push(rec); write(all); return rec.id;
      },
      auth: {
        async getUser() { return sessionStorage.getItem(SESSION) ? { id: 'demo-owner', email: 'owner@demo' } : null; },
        async signIn(_email, passcode) {
          if (String(passcode) !== String(cfg.adminPasscode || 'rnr2025')) throw new Error('Incorrect passcode.');
          sessionStorage.setItem(SESSION, '1'); return { id: 'demo-owner', email: 'owner@demo' };
        },
        async signUp() { throw new Error('Sign-up is available in production (Supabase) mode.'); },
        async signOut() { sessionStorage.removeItem(SESSION); },
        onAuthChange() { return function () {}; }
      },
      async getMyTenant() { return TENANT; },
      async createTenant() { return TENANT.id; },
      async list() { return read().slice().sort((a, b) => (a.scheduled_date || '').localeCompare(b.scheduled_date || '')); },
      async create(a) {
        const rec = Object.assign({ id: uid(), tenant_id: TENANT.id, status: a.status || 'pending', source: a.source || 'admin', created_at: new Date().toISOString(), updated_at: new Date().toISOString() }, a);
        const all = read(); all.push(rec); write(all); return rec;
      },
      async update(id, patch) {
        const all = read(); const i = all.findIndex((x) => x.id === id);
        if (i < 0) throw new Error('Appointment not found.');
        all[i] = Object.assign({}, all[i], patch, { updated_at: new Date().toISOString() }); write(all); return all[i];
      },
      async remove(id) { write(read().filter((x) => x.id !== id)); },
      subscribe(cb) { listeners.add(cb); return () => listeners.delete(cb); }
    };
  }

  /* ------------------------------------------------------------------ *
   * SUPABASE backend — real auth + RLS-scoped Postgres.                *
   * ------------------------------------------------------------------ */
  function createRemoteBackend() {
    let client = null;
    const listeners = new Set();
    const emit = () => listeners.forEach((f) => { try { f(); } catch (_) {} });

    async function db() {
      if (client) return client;
      const mod = await import(cfg.supabaseEsm || 'https://esm.sh/@supabase/supabase-js@2');
      client = mod.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, { auth: { persistSession: true, autoRefreshToken: true } });
      return client;
    }
    const unwrap = (res) => { if (res.error) throw toError(res.error); return res.data; };

    return {
      mode: 'supabase',

      async getTenantProfile() {
        const c = await db();
        const data = unwrap(await c.rpc('get_tenant_public', { _slug: cfg.tenantSlug }));
        return (data && data[0]) || null;
      },

      async book(p) {
        const c = await db();
        return unwrap(await c.rpc('book_appointment', {
          _slug: cfg.tenantSlug,
          _customer_name: p.customer_name, _phone: p.phone, _email: p.email,
          _service: p.service, _property_type: p.property_type,
          _scheduled_date: p.scheduled_date || null, _time_window: p.time_window,
          _address: p.address, _details: p.details
        }));
      },

      auth: {
        async getUser() { const c = await db(); const { data } = await c.auth.getUser(); return data.user || null; },
        async signIn(email, password) { const c = await db(); return unwrap(await c.auth.signInWithPassword({ email, password })).user; },
        async signUp(email, password) { const c = await db(); return unwrap(await c.auth.signUp({ email, password })).user; },
        async signOut() { const c = await db(); const { error } = await c.auth.signOut(); if (error) throw toError(error); },
        onAuthChange(cb) { let sub; db().then((c) => { sub = c.auth.onAuthStateChange((_e, s) => cb(s ? s.user : null)).data.subscription; }); return () => { if (sub) sub.unsubscribe(); }; }
      },

      async getMyTenant() {
        const c = await db();
        const rows = unwrap(await c.from('tenants').select('id, slug, name, phone, email, area').limit(1));
        return (rows && rows[0]) || null;   // RLS returns only tenants the user belongs to
      },
      async createTenant(t) {
        const c = await db();
        return unwrap(await c.rpc('create_tenant', { _name: t.name, _slug: t.slug, _phone: t.phone, _email: t.email, _area: t.area }));
      },

      async list() {
        const c = await db();
        return unwrap(await c.from('appointments').select('*').order('scheduled_date', { ascending: true })) || [];
      },
      async create(a) {
        const c = await db();
        const tenant = await this.getMyTenant();
        if (!tenant) throw new Error('No business found for this account.');
        const row = Object.assign({}, a, { tenant_id: tenant.id, status: a.status || 'pending', source: a.source || 'admin' });
        const data = unwrap(await c.from('appointments').insert(row).select().single()); emit(); return data;
      },
      async update(id, patch) {
        const c = await db();
        const data = unwrap(await c.from('appointments').update(patch).eq('id', id).select().single()); emit(); return data;
      },
      async remove(id) { const c = await db(); const { error } = await c.from('appointments').delete().eq('id', id); if (error) throw toError(error); emit(); },

      subscribe(cb) {
        listeners.add(cb);
        let channel;
        db().then((c) => {
          channel = c.channel('rnr-appointments')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'appointments' }, cb)
            .subscribe();
        });
        return () => { listeners.delete(cb); if (channel && client) client.removeChannel(channel); };
      }
    };
  }

  window.RNRStore = useRemote ? createRemoteBackend() : createLocalBackend();
})();
