# HANDOFF: Silver Lining React -> static HTML/CSS/JS

Read this file first. Then continue from "STATUS".

## Goal
Convert the Vite + React + TypeScript site in `SilverLining-codex-site-security-consent.zip` into a plain static site: HTML + one `style.css` + one `script.js`. No React, no build step, no server.

## Source
- `src/App.tsx` (353 lines, ALL pages and logic), `src/WhyUs.tsx`, 10 CSS files in `src/`
- `src/config/site.config.ts` (siteUrl, contactEmail)
- `public/` = all images, PDF, sitemap.xml, robots.txt (copy as is)
- `index.html` has the SEO meta + JSON-LD (keep)
- `DESIGN.md` = colour tokens/fonts (follow it). `RULES.md` wins if they conflict.
- Routing is `pushState` (see `pagePaths` + `pageForPath` in App.tsx). Each route becomes a real `.html` file.

## Decisions (made by the user, do not re-ask)
1. Form: use **Web3Forms** (https://api.web3forms.com/submit). Access key goes in a placeholder `YOUR_WEB3FORMS_KEY`; user pastes it later. Send to info@slmarqueeandevents.uk.
2. No auto-confirmation email. On success show a "Download our packages PDF" button linking `/silver-lining-event-packages.pdf`.
3. REMOVE: cookie banner, cookie settings footer link, cookie text in privacy page, `api/`, `server.mjs`, `vercel.json`, Resend/Upstash, localStorage cooldown/limit logic. Privacy page: keep it, but change the "Cookies and browser storage", "Spam prevention" and "Resend" wording to match (Web3Forms handles the form email, no cookies used).
4. KEEP: all SEO tags, JSON-LD, sitemap.xml, robots.txt, same URL structure (so Google rankings don't break), the Privacy + Terms legal text, AI-use notice, "AI" image watermarks.
5. Keep the design identical to the original (same look, animations, splash, carousel, gallery popup, scroll reveal).

## Plan
1. Read all source. List pages + shared parts.
2. Build `style.css` (merge all CSS, keep DESIGN.md tokens) and `script.js` (menu, carousel, gallery popup, scroll reveal, splash, form).
3. Build pages (shared header/footer pasted into each).
4. Wire the form to Web3Forms.
5. Update sitemap.xml to the new URLs.
6. Test in a headless browser: links, images, form, mobile width. Compare against the original.
7. Zip the result: html pages + style.css + script.js + public assets.

## STATUS
- [x] Zip read, decisions made
- [x] Step 1: source read (7 pages: home, packages, gallery, sizes, questions, privacy, terms; WhyUs.tsx was unused)
- [x] Step 2: style.css (all CSS merged, cookie CSS removed) + script.js
- [x] Step 3: pages built (flat .html files, relative paths, .htaccess maps /packages -> packages.html)
- [x] Step 4: form -> Web3Forms (key placeholder in script.js: WEB3FORMS_KEY)
- [x] Step 5: sitemap.xml already used clean URLs (/packages etc.), unchanged
- [x] Step 6: tested in headless Chromium (desktop + mobile): no JS errors, form, menu, packages flip, gallery + lightbox, Lumi all work
- [x] Step 7: zip delivered: SilverLining-static.zip
- [ ] USER TODO: paste Web3Forms key in script.js, upload to hosting, test one real enquiry

## Notes
- Build source: pages are generated, so edit the .html files directly from now on.
- Splash screen shows only on home, only when arriving from outside the site (no storage used).
- Privacy page edited: cookie paragraph replaced (no cookies; mentions Google Fonts sends IP), spam paragraph reworded, Resend -> Web3Forms, "Last updated" set to 13 December 2026. Client should approve this legal wording.
- Google Fonts still loads from Google. For full privacy, self-host the 3 fonts (Playfair Display, Open Sans, Crimson Pro).
- No auto-confirmation email to the customer; success message shows a packages PDF download link instead.
- Hostinger: .htaccess works on Apache/LiteSpeed. On Netlify/Vercel/Cloudflare Pages clean URLs work automatically.
