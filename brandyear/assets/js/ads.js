// ads.js — centralized ad control. One place to manage everything ad-related.
//
// WHY A MODULE: keeps AdSense policy-compliant and lets you turn ads on/off,
// swap the network, or kill a slot in one place without touching the app.
//
// SETUP:
//   1. Get approved by Google AdSense (https://adsense.google.com). Your site needs
//      real content to be approved — this project's FAQ/how-it-works sections are there
//      for exactly that reason. Do NOT request approval on a blank page.
//   2. Paste your publisher ID below and add the AdSense loader <script> in index.html
//      (see the <!-- ADSENSE --> block there).
//   3. Create ad units in AdSense, paste their slot IDs into SLOTS below.
//
// POLICY GUARDRAILS BAKED IN (do not remove — violating these can get you banned):
//   - No ads inside the download/capture modals (no ads on pop-ups / dialogs).
//   - No ads that could be mistaken for the app's own buttons (kept in labelled containers).
//   - Ads only render in dedicated, clearly-separated content slots.
//   - Nothing auto-clicks; we never encourage clicks.

export const ADS = {
  ENABLED: false,                 // ← set true only AFTER AdSense approves you
  PUBLISHER_ID: 'ca-pub-XXXXXXXXXXXXXXXX',  // ← your AdSense publisher ID
  SLOTS: {
    inFeed:   'XXXXXXXXXX',       // a slot placed between rows of the creative grid
    belowFold:'XXXXXXXXXX',       // a slot inside the content/FAQ area
    footer:   'XXXXXXXXXX'        // a slot above the footer
  }
};

// Render all configured AdSense units found in the DOM.
export function initAds() {
  if (!ADS.ENABLED) return;
  document.querySelectorAll('.ad-slot[data-ad-slot]').forEach(el => {
    if (el.dataset.filled === '1') return;
    el.dataset.filled = '1';
    const ins = document.createElement('ins');
    ins.className = 'adsbygoogle';
    ins.style.display = 'block';
    ins.setAttribute('data-ad-client', ADS.PUBLISHER_ID);
    ins.setAttribute('data-ad-slot', el.dataset.adSlot);
    ins.setAttribute('data-ad-format', el.dataset.adFormat || 'auto');
    ins.setAttribute('data-full-width-responsive', 'true');
    el.appendChild(ins);
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
  });
}

// Helper to stamp the right slot IDs onto the placeholders in index.html at runtime.
export function configureSlots() {
  if (!ADS.ENABLED) return;
  const map = { inFeed: ADS.SLOTS.inFeed, belowFold: ADS.SLOTS.belowFold, footer: ADS.SLOTS.footer };
  document.querySelectorAll('.ad-slot[data-ad-name]').forEach(el => {
    const id = map[el.dataset.adName];
    if (id) el.setAttribute('data-ad-slot', id);
    el.style.display = 'block';   // reveal only when ads are enabled
  });
}
