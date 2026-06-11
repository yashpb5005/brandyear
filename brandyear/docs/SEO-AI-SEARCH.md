# SEO & AI-search optimisation

This covers Google, **and** AI answer engines (ChatGPT Search, Perplexity, Google AI Overviews / Gemini). The two overlap but aren't identical.

## What's already built in

**Classic SEO**
- Descriptive `<title>` and meta description targeting real search intent ("Diwali post for business", "free festival post maker").
- Canonical URL, robots meta, keywords.
- Open Graph + Twitter cards (so shared links on WhatsApp/FB/X look good — big for organic spread).
- `sitemap.xml` + `robots.txt`.
- Semantic HTML: one `<h1>`, section `<h2>`s, real readable copy, FAQ.

**AI-search specific**
- **Real crawlable text.** AI engines read text, not `<canvas>`. The page has a written hero, how-it-works, festival list, and FAQ — so an AI can actually understand and describe the product. A canvas-only app would be invisible to them; this isn't.
- **`llms.txt`** — a plain-language summary at the site root for AI crawlers.
- **Structured data (JSON-LD)**: `WebApplication` + `FAQPage`. This is the single biggest lever for AI comprehension — it states, in machine-readable form, what the tool is, that it's free, who it's for, and answers common questions. AI engines lean heavily on this.
- **`robots.txt` explicitly allows** GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Google-Extended, ClaudeBot, Bingbot.
- Clear question-and-answer phrasing in the FAQ — AI answers are often assembled from Q&A-shaped content.

## Why the written content matters more than usual

Your app is a `<canvas>` tool. To a crawler, canvas pixels are nothing. Everything an AI or search engine knows about you comes from the **text** on the page and the structured data. That's why the page intentionally includes prose describing what BrandYear is, who it's for, and what it does — even though a human mostly just uses the grid. Don't delete that content to "clean up" the page; it's what makes you findable.

## What only you can finish

1. **Make an OG image** (`/assets/og-image.png`, 1200×630). Referenced in the meta tags. Until it exists, shared links show no preview image. A simple branded card with "BrandYear — free festival creatives" works.
2. **Replace `brandyear.in`** with your real domain everywhere (index.html, robots.txt, sitemap.xml, llms.txt).
3. **Verify in Search Console + Bing Webmaster Tools** and submit the sitemap.
4. **Earn mentions.** AI engines weight being referenced elsewhere (directories, a Product Hunt / Reddit / IndieHackers post, blog mentions). A few real mentions of "BrandYear — free festival creative tool for Indian businesses" do more for AI visibility than any on-page tweak.

## Ongoing (cheap, high-leverage)
- Add a small **content layer** later — short articles like "Diwali marketing ideas for small shops" — that answer real questions and link into the tool. This is also where ad revenue would make sense if you ever want it (content, not the product UI).
- Keep the FAQ honest and current; update `llms.txt` whenever the offering changes.

## Note on accuracy
AI engines will paraphrase your `llms.txt` and structured data. Keep them factually exact (pricing, what's free, what's included) so you don't get misdescribed.
