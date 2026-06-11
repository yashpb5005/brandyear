// app.js — wires the UI together. Imports data, engine, and capture.
import { OCCASIONS } from './occasions.js';
import { render, extractPalette } from './render.js';
import { CONFIG, track, hasLead, submitLead, validEmail, validPhone } from './capture.js';
import { initAds, configureSlots } from './ads.js';

const W = 1080, H = 1080;
const state = {
  logo: null,
  name: localStorageGet('by_brand_name') || 'Your Brand',
  accent: '#e8a13a',
  palette: ['#e8a13a', '#c0392b', '#2c7873', '#8e44ad']
};

function localStorageGet(k){ try { return localStorage.getItem(k); } catch { return null; } }
function localStorageSet(k,v){ try { localStorage.setItem(k,v); } catch {} }

const brand = () => ({ logo: state.logo, name: state.name, accent: state.accent });

// ---- build grid ----
const grid = document.getElementById('grid');
const thumbs = [];
OCCASIONS.forEach(occ => {
  const card = document.createElement('button');
  card.className = 'card'; card.type = 'button';
  card.setAttribute('aria-label', `${occ.name} creative for your brand`);
  const c = document.createElement('canvas'); c.width = 540; c.height = 540;
  card.appendChild(c);
  const meta = document.createElement('div'); meta.className = 'meta';
  meta.innerHTML = `<span class="o">${occ.name}</span><span class="mn">${occ.m.slice(0,3)}</span>`;
  card.appendChild(meta);
  card.onclick = () => openModal(occ);
  grid.appendChild(card);
  thumbs.push({ occ, ctx: c.getContext('2d') });
});

function drawThumb(t){ t.ctx.save(); t.ctx.scale(540/W, 540/H); render(t.ctx, W, H, t.occ, brand()); t.ctx.restore(); }
function drawAll(){ thumbs.forEach(drawThumb); }

// ---- brand name ----
const brandInput = document.getElementById('brand');
brandInput.value = state.name;
brandInput.oninput = () => {
  state.name = brandInput.value; localStorageSet('by_brand_name', state.name);
  drawAll(); if (currentOcc && modal.classList.contains('open')) render(bigCtx, W, H, currentOcc, brand());
};

// ---- swatches ----
const swWrap = document.getElementById('swatches');
function renderSwatches(){
  swWrap.innerHTML = '';
  state.palette.forEach(c => {
    const d = document.createElement('button'); d.type = 'button';
    d.className = 'sw' + (c === state.accent ? ' active' : '');
    d.style.background = c; d.setAttribute('aria-label', 'Use this accent colour');
    d.onclick = () => { state.accent = c; renderSwatches(); drawAll();
      if (currentOcc && modal.classList.contains('open')) render(bigCtx, W, H, currentOcc, brand()); };
    swWrap.appendChild(d);
  });
}

// ---- upload ----
const uploadBtn = document.getElementById('uploadBtn');
const fileInput = document.getElementById('file');
uploadBtn.onclick = () => fileInput.click();
fileInput.onchange = e => {
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = ev => { const img = new Image(); img.onload = () => {
    state.logo = img; state.palette = extractPalette(img); state.accent = state.palette[0];
    uploadBtn.textContent = '✓ Logo set'; uploadBtn.classList.add('set');
    renderSwatches(); drawAll();
    track('logo_uploaded');
  }; img.src = ev.target.result; };
  r.readAsDataURL(f);
};

// ---- modal ----
const modal = document.getElementById('modal');
const bigCv = document.getElementById('bigCv');
const bigCtx = bigCv.getContext('2d');
let currentOcc = null;
function openModal(occ){
  currentOcc = occ;
  document.getElementById('mKicker').textContent = occ.m;
  document.getElementById('mName').textContent = occ.name;
  document.getElementById('mDesc').textContent = occ.desc;
  render(bigCtx, W, H, occ, brand());
  modal.classList.add('open');
  track('creative_opened', { occasion: occ.id });
}
document.getElementById('closeBtn').onclick = () => modal.classList.remove('open');
modal.onclick = e => { if (e.target === modal) modal.classList.remove('open'); };

// ---- download (gated by capture) ----
function doDownload(){
  bigCv.toBlob(b => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(b);
    a.download = (state.name || 'brand').replace(/\s+/g, '-').toLowerCase() + '-' + currentOcc.id + '.png';
    a.click();
    track('creative_downloaded', { occasion: currentOcc.id });
  }, 'image/png');
}
document.getElementById('dl').onclick = () => {
  if (hasLead()) { doDownload(); return; }
  openCapture();
};

// ---- capture gate ----
const cap = document.getElementById('capture');
const capEmail = document.getElementById('capEmail');
const capPhone = document.getElementById('capPhone');
const capOptin = document.getElementById('capOptin');
const capErr = document.getElementById('capErr');
const capSubmit = document.getElementById('capSubmit');
function openCapture(){ capErr.textContent = ''; cap.classList.add('open'); capEmail.focus(); track('capture_shown', { occasion: currentOcc?.id }); }
document.getElementById('capClose').onclick = () => cap.classList.remove('open');
cap.onclick = e => { if (e.target === cap) cap.classList.remove('open'); };
capSubmit.onclick = async () => {
  capErr.textContent = '';
  if (!validEmail(capEmail.value)) { capErr.textContent = 'Please enter a valid email.'; return; }
  if (!validPhone(capPhone.value)) { capErr.textContent = 'Please enter a 10-digit WhatsApp number.'; return; }
  capSubmit.disabled = true; capSubmit.textContent = 'Saving…';
  const ok = await submitLead({
    email: capEmail.value, whatsapp: capPhone.value, brand: state.name,
    occasionId: currentOcc?.id, wantsWhatsApp: capOptin.checked
  });
  capSubmit.disabled = false; capSubmit.textContent = 'Get my creative';
  if (ok) { cap.classList.remove('open'); doDownload(); }
  else { capErr.textContent = 'Could not save right now — please try again.'; }
};

// ---- boot ----
function boot(){ renderSwatches(); drawAll(); configureSlots(); initAds(); }
if (document.fonts && document.fonts.ready) { document.fonts.ready.then(boot); setTimeout(boot, 700); }
else { boot(); }

// expose WhatsApp number if configured (optional UI)
if (CONFIG.OWNER_WHATSAPP) {
  const w = document.getElementById('waNote');
  if (w) w.style.display = 'block';
}
