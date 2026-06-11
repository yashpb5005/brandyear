# BrandYear

Free branded festival creatives for Indian small businesses. Upload a logo once → get 12 ready-to-post social media creatives, one per month/festival.

This is **tool #1** of a planned suite. It is built so the shared accounts layer and future tools plug in **without a rewrite**. Read `docs/ARCHITECTURE.md` before adding features.

## What's in here

```
brandyear/
├── index.html              # the page — SEO + AI-search optimised, contains the app markup
├── assets/
│   ├── css/styles.css
│   └── js/
│       ├── occasions.js     # the 12 template definitions (data only)
│       ├── render.js        # the canvas engine (draws a creative from occasion + brand)
│       ├── capture.js       # email/WhatsApp lead capture + analytics  ← your distribution layer
│       ├── ads.js           # Google AdSense control (off until approved)
│       └── app.js           # wires UI: grid, modal, upload, capture gate
├── robots.txt               # welcomes Google + AI crawlers
├── sitemap.xml
├── llms.txt                 # plain-language summary for ChatGPT/Perplexity/Gemini
├── manifest.webmanifest
└── docs/
    ├── DEPLOY.md            # go live free, step by step
    ├── SEO-AI-SEARCH.md     # what's done + the few things only you can finish
    ├── ADSENSE.md           # turn on ad revenue (after approval) + honest expectations
    └── ARCHITECTURE.md      # how the accounts layer + tools #2..N plug in later
```

## Run locally

It's a static site with ES modules, so it needs to be served over http (not opened as a file).

```bash
# any of these from the project root:
npx serve .
# or
python3 -m http.server 8000
```
Then open the printed URL.

## Before you go live (3 things)

1. **Set where leads go.** Open `assets/js/capture.js`, set `LEAD_ENDPOINT` (Formspree/Brevo/etc.). Until you do, it runs in demo mode (leads logged + queued locally, nothing sent).
2. **Turn on analytics.** Uncomment the Plausible or GA block in `index.html` and set the matching value in `capture.js`.
3. **Replace `brandyear.in`** with your real domain everywhere (index.html, robots.txt, sitemap.xml, llms.txt).

**For ad revenue:** ads are wired in but off by default. Deploy first, get AdSense approval (the page has the content needed to pass), then flip them on. Full steps and realistic expectations in `docs/ADSENSE.md`.

Then follow `docs/DEPLOY.md`.

## The strategy this serves

Free isn't the product — it's distribution. Every visitor either teaches you something (analytics) or becomes reachable (email/WhatsApp). The captured pool is the asset. See `docs/ARCHITECTURE.md` for how this feeds tools #2..N and, eventually, the agentic B2B product.
