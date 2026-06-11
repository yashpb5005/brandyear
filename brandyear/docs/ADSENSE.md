# Google AdSense — setup & honest expectations

Ads are wired in but **off by default**. Turn them on only after Google approves you.

## Read this first (expectations)
- AdSense pays per ~1,000 views. **Indian traffic earns among the lowest rates globally.**
- Early on (hundreds–low thousands of visitors), expect **very little** — think pocket money, not runway.
- Ads are a *supplement*. The real value of this free tool is the captured email/WhatsApp pool. Don't let ads cannibalise that — the capture gate still comes first in the flow.

## Step 1 — Get approved
1. Deploy the site first (it must be live, with content). See `DEPLOY.md`.
2. Apply at https://adsense.google.com with your domain.
3. **Why approval often fails: thin pages.** This project includes how-it-works, a festival list, and an FAQ specifically so you have enough real content to pass. Don't strip that content.
4. Approval can take days to a few weeks. You can run the tool (and collect leads) the whole time.

## Step 2 — Turn ads on
1. In `index.html`, uncomment the AdSense loader `<script>` in the `<!-- GOOGLE ADSENSE -->` block and set your publisher ID (`ca-pub-XXXX`).
2. Create ad units in AdSense → copy each unit's **slot ID**.
3. In `assets/js/ads.js`:
   - set `ENABLED: true`
   - set `PUBLISHER_ID` to your `ca-pub-XXXX`
   - paste the slot IDs into `SLOTS` (`inFeed`, `belowFold`, `footer`)
4. Redeploy. The three ad placeholders reveal themselves automatically.

## Where the ads sit (and why)
Three responsive slots, all **outside** the app's interactive area:
- **inFeed** — below the creative grid, after the user has engaged.
- **belowFold** — within the content/FAQ section.
- **footer** — above the footer.

Deliberately **no ads inside** the creative preview modal or the email/WhatsApp capture modal. Ads on dialogs/pop-ups violate AdSense policy and would also wreck your capture conversion. Each slot is labelled "Advertisement" and visually separated so it can't be mistaken for the app's own buttons (also a policy requirement).

## Policy guardrails baked in (don't remove)
- No ads on modals/pop-ups.
- Ads clearly labelled and separated.
- Nothing auto-refreshes or encourages clicks.
- Single network, single control point (`ads.js`) so you can disable everything instantly if you get a policy warning.

## A better revenue path as you grow
Ad rates rise sharply with content depth and intent. The higher-leverage move later is a small **content layer** — short, genuinely useful articles ("Diwali marketing ideas for small shops", "WhatsApp message templates for festivals") — which earn far more per visitor than a tool page and also feed SEO/AI-search. When you're ready for that, ads belong there, on content, more than on the tool UI.

## If you ever need to kill ads fast
Set `ENABLED: false` in `ads.js` and redeploy. All slots hide; nothing else changes.
