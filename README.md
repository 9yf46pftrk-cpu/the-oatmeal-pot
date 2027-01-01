# The Oatmeal Pot — site4 (K-food)

Static English niche site about Korean food, recipes and ingredients.
Warm oatmeal design. This folder is the GitHub Pages repository root.
**Not deployed. No CNAME file is included, on purpose.**

## Structure
- `index.html` — home with working category filter (assets/main.js)
- `articles/kimchi-jjigae-doenjang-jjigae-recipes.html`
- `articles/korean-grocery-ingredients-guide.html`
- `about.html`, `contact.html`, `privacy.html`, `terms.html`
- `assets/style.css`, `assets/main.js`, `assets/config.js`
- `images/*.webp` — real Wikimedia Commons photos, see CREDITS.md
- `sitemap.xml`, `rss.xml`, `robots.txt`, `ads.txt` (commented placeholder)

## Current safety state (do not launch like this)
- Every HTML page has `<meta name="robots" content="noindex, nofollow">`.
- `robots.txt` disallows everything: `User-agent: *` / `Disallow: /`.
- Canonical / Open Graph / sitemap / RSS URLs use `https://example.com`.
- GA4 ID is `G-XXXXXXXXXX`, AdSense publisher is `pub-XXXXXXXXXXXXXXXX`,
  contact email is `contact@example.com`. Analytics/ads are NOT loaded.

## Domain connection checklist
1. [ ] Choose the real domain and set `SITE_URL` in `assets/config.js`.
2. [ ] Replace every `https://example.com` in HTML, sitemap.xml and rss.xml
       (canonical, og:url, og:image, twitter:image, JSON-LD, RSS links).
3. [ ] Replace `contact@example.com` with a real mailbox (contact/privacy/terms).
4. [ ] Create the GitHub repository, push this folder as the root, enable
       GitHub Pages (Settings → Pages → deploy from branch, root).
5. [ ] In the DNS provider, point the domain to GitHub Pages
       (apex A/AAAA records or www CNAME, per GitHub's current docs),
       then set the custom domain in Settings → Pages.
       GitHub will create the `CNAME` file at that point — do not add one before.
6. [ ] Wait for DNS, enable "Enforce HTTPS", verify the site loads on the domain.
7. [ ] Only now: remove the noindex meta from every page and replace
       robots.txt with an allow rule that references the sitemap.
8. [ ] Submit sitemap.xml in Google Search Console and verify ownership.
9. [ ] If using GA4: put the real `G-...` ID in assets/config.js and add the
       gtag snippet; update privacy.html first.
10. [ ] If using AdSense: put the real `pub-...` ID in assets/config.js,
        uncomment ads.txt with the real ID, and update privacy.html.
11. [ ] Re-check: no broken internal links, images load, RSS validates,
        photo credits (CREDITS.md) still present.
