# Architecture — and the upgrade path

This file is the most important one for your long game. It explains how today's free tool becomes a shared platform for tools #2..N and, later, the agentic B2B product — **without rewrites**.

## Today (v1, live version)

- **100% static, client-side.** No backend, no server cost per creative. The render engine runs in the browser. This is what makes the free tier genuinely free for you to operate.
- **Capture is the only "backend".** `capture.js` sends each lead (email + WhatsApp + which occasion + brand name) to one configurable endpoint. That captured pool is the asset.
- **No login yet.** Brand name persists in `localStorage` for convenience; the uploaded logo is per-session.

This is deliberately the smallest thing that still builds a reachable audience.

## The single rule that keeps upgrades clean

> **One audience, one login, one user table — across every tool.**

Everything below assumes you will, when ready, stand up **one** account system (recommended: Supabase — free tier gives Postgres + auth + storage). All future tools sit on top of that same system. Do not ship tool #2 as a separate island; that's the trap.

## v2 — add accounts (the distribution upgrade)

When tool #1 shows real pull (people returning, asking for more), add Supabase. The change is contained:

- **`capture.js` → `sendLead()`** is the ONE function to swap. Instead of POSTing to Formspree, it `upsert`s into Supabase `businesses` + `leads`. The rest of the app doesn't change.
- Add a thin auth UI (Supabase magic-link / Google). Logo + brand colour move from per-session to saved on the `businesses` row, so a returning user sees their brand already applied.

Suggested schema (start minimal):
```
businesses   ( id, email, whatsapp, name, category, city, created_at )
brand_assets ( id, business_id → businesses, logo_url, accent_hex, updated_at )
activity     ( id, business_id → businesses, tool, event, occasion, created_at )
```
`activity` is the gold: it records which tools each business uses and how often. That's what tells you, a year from now, exactly who to invite to the agentic product and what they struggle with.

## v3 — tools #2..N on the same foundation

Each new micro-tool is a new page/route on the **same** project and the **same** login:
- Reuse: auth, `businesses`/`brand_assets`, analytics (`track()`), capture, deploy pipeline.
- Add: that tool's own render/logic module (mirroring `render.js`) and its own row-type in `activity`.
- Because the brand (logo, colour, name) is already saved, tool #2 is instant for an existing user — no re-upload. That shared brand profile is the reason the suite feels like one product, not ten.

Keep every tool serving the **same ICP** (Indian SMB owner) and make each one the *manual version of a workflow your future agent will automate*. That's what makes the portfolio compound into the B2B product instead of fragmenting.

## v4 — the agentic B2B product

By the time you build it you will have: a list of SMBs who trust your brand, their brand assets on file, and per-tool activity data showing which workflows they do by hand. The agent's job is to do those workflows automatically. You launch to a warm, segmented audience instead of cold-starting. The free tools were the distribution and the research all along.

## What NOT to do (so you don't paint yourself in)
- Don't ship the second tool as a separate codebase with its own login. One login, always.
- Don't treat logos/colours as the valuable data — the value is identity + behaviour + the permission to reach them. Make sure `activity` and contact consent are captured from day one (they are, in v1's lead payload).
- Don't add a backend before you need one. v1 stays static and free until tool #1 proves pull. Add Supabase at v2, not before.
```
