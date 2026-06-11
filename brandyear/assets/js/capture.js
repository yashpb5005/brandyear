// capture.js — turns anonymous visitors into a reachable pool.
// This is the most important file for your strategy: without it you get traffic, not distribution.
//
// HOW IT WORKS:
//   Before a user downloads their creative, we ask for email + WhatsApp number (once).
//   We send that lead to CONFIG.LEAD_ENDPOINT and fire analytics events.
//   After that, downloads are unlocked for the session.
//
// UPGRADE PATH (accounts layer, later):
//   Replace sendLead() internals with a call to Supabase. Everything else stays the same.
//   See docs/ARCHITECTURE.md.

export const CONFIG = {
  // ── Where leads go. Pick ONE and paste your endpoint. All have free tiers. ──
  // Option A — Formspree:   https://formspree.io  →  "https://formspree.io/f/XXXXXXX"
  // Option B — Brevo/MailerLite via a webhook, or a Google Apps Script Web App URL.
  // Leave as '' to run in DEMO mode (leads are logged to console + queued locally, nothing sent).
  LEAD_ENDPOINT: '',

  // ── Analytics. Enable whichever you use; both are optional. ──
  // Plausible: add the script tag in index.html (see <!-- ANALYTICS --> block) and set DOMAIN.
  PLAUSIBLE_DOMAIN: '',           // e.g. 'brandyear.in'
  // Google Analytics 4: add the gtag snippet in index.html and set the ID here.
  GA_MEASUREMENT_ID: '',          // e.g. 'G-XXXXXXX'

  // Your WhatsApp number for the "get monthly templates on WhatsApp" opt-in (optional display).
  OWNER_WHATSAPP: ''              // e.g. '919999999999'
};

const SESSION_KEY = 'by_lead_done';
const QUEUE_KEY = 'by_lead_queue';

// ---- analytics ----
export function track(event, props = {}) {
  try {
    if (window.plausible) window.plausible(event, { props });
    if (window.gtag) window.gtag('event', event, props);
    // Always log so you can see events while developing.
    console.log('[track]', event, props);
  } catch (e) { /* analytics must never break the app */ }
}

// ---- lead capture ----
export function hasLead() {
  try { return sessionStorage.getItem(SESSION_KEY) === '1'; } catch { return false; }
}

function markLeadDone() {
  try { sessionStorage.setItem(SESSION_KEY, '1'); } catch {}
}

// The ONE function to swap when you move to Supabase accounts.
async function sendLead(lead) {
  if (!CONFIG.LEAD_ENDPOINT) {
    // DEMO mode — no endpoint configured yet. Queue locally so nothing is lost.
    try {
      const q = JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]');
      q.push(lead); localStorage.setItem(QUEUE_KEY, JSON.stringify(q));
    } catch {}
    console.log('[lead:demo] no endpoint set — queued locally:', lead);
    return { ok: true, demo: true };
  }
  const res = await fetch(CONFIG.LEAD_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify(lead)
  });
  return { ok: res.ok };
}

// Validation helpers (light — we want capture, not friction).
export function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
export function validPhone(v) { return /^[0-9]{10}$/.test(v.replace(/\D/g, '').slice(-10)); }

// Called by the capture modal. Returns true on success.
export async function submitLead({ email, whatsapp, brand, occasionId, wantsWhatsApp }) {
  const lead = {
    email: email.trim(),
    whatsapp: whatsapp.replace(/\D/g, '').slice(-10),
    brand: (brand || '').trim(),
    occasion: occasionId || '',
    whatsapp_optin: !!wantsWhatsApp,
    source: 'brandyear',
    ts: new Date().toISOString()
  };
  try {
    const r = await sendLead(lead);
    if (r.ok) {
      markLeadDone();
      track('email_captured', { occasion: lead.occasion, whatsapp_optin: lead.whatsapp_optin });
      return true;
    }
    return false;
  } catch (e) {
    console.error('[lead] send failed', e);
    return false;
  }
}
