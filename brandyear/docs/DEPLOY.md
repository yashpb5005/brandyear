# Going live (free)

The site is static, so it deploys for free on Vercel, Netlify, or Cloudflare Pages with **no build step**. Pick one.

## Step 1 — Put the code on GitHub
1. Create a free GitHub account and a new repository (e.g. `brandyear`).
2. Upload this whole folder (or `git push` it). The important thing: `index.html` must be at the repo root.

## Step 2 — Deploy
Pick one host (all free tiers, all fine for early traffic):

**Cloudflare Pages** (often fastest in India)
- Sign in → Workers & Pages → Create → Pages → connect your repo.
- Build command: *(leave empty)* · Build output directory: `/` (root).
- Deploy. You get `your-project.pages.dev`.

**Vercel**
- Sign in with GitHub → Add New → Project → import your repo.
- Framework preset: **Other**. No build command. Deploy.
- You get `your-project.vercel.app`.

**Netlify**
- Sign in → Add new site → Import from Git → pick repo.
- Build command empty, publish directory `/`. Deploy.
- You get `your-project.netlify.app`.

You can launch and test on the free subdomain. Buy a custom domain only once it's sticking.

## Step 3 — (Optional) custom domain
- Buy a domain (Cloudflare Registrar usually cheapest; `.in` is cheap for India).
- In your host's dashboard → Domains → add it → follow the DNS steps shown.
- **Then** replace `brandyear.in` with your domain in: `index.html`, `robots.txt`, `sitemap.xml`, `llms.txt`.

## Step 4 — Wire up lead capture (do this before sharing widely)
Without this, you get traffic you can't act on. Choose one:

**Formspree (simplest)**
1. Create a free Formspree form → copy its endpoint (`https://formspree.io/f/XXXX`).
2. In `assets/js/capture.js` set `LEAD_ENDPOINT` to that URL.
3. Done — submissions arrive in Formspree and forward to your email.

**Brevo / MailerLite (better — builds a mailing list you can broadcast to)**
- Use their hosted form or API/webhook. Point `LEAD_ENDPOINT` at it, or adapt `sendLead()` in `capture.js`.
- This is preferable because the whole strategy depends on being able to email the pool later.

**Google Sheet (zero-cost fallback)**
- Create a Google Apps Script Web App that appends POSTed JSON to a Sheet; use its URL as `LEAD_ENDPOINT`.

## Step 5 — Turn on analytics
- **Plausible**: uncomment its script in `index.html`, set `data-domain`, and set `PLAUSIBLE_DOMAIN` in `capture.js`. (Plausible has a paid plan; Cloudflare Web Analytics is a free alternative — add its snippet the same way.)
- **GA4**: uncomment the gtag block in `index.html`, set the ID, and set `GA_MEASUREMENT_ID` in `capture.js`.
- Custom events already fire: `logo_uploaded`, `creative_opened`, `capture_shown`, `email_captured`, `creative_downloaded`. These are your funnel.

## Step 6 — Submit for indexing
- Google Search Console: add your domain, submit `sitemap.xml`.
- Bing Webmaster Tools: same (Bing also powers some AI search).

## The numbers to watch (your funnel)
- visitors → `logo_uploaded` (intent)
- `capture_shown` → `email_captured` (capture rate)
- `email_captured` → `creative_downloaded` (completion)
- returning visitors in 30 days (the real distribution signal)
