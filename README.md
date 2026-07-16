# Finora — Corporate Financial Consulting Website

A production-grade, bilingual (Ukrainian / English) marketing website for a B2B
corporate finance consultancy in Ukraine. Static HTML + Tailwind CSS, no
framework, no runtime dependencies.

> **Brand is a placeholder.** "Finora", the logo, contact details
> (`hello@finora.ua`, `+380 (00) 000-00-00`), the testimonial and all metrics
> are illustrative. Replace them with the real company's data before launch —
> see [Customizing](#customizing).

---

## Design system

The visual direction is documented in
[`design-system/finora/MASTER.md`](design-system/finora/MASTER.md), generated
with the **UI/UX Pro Max** skill and refined by hand. Summary:

| Aspect | Decision |
|--------|----------|
| Style | **Trust & Authority** — credentials, metrics, restraint |
| Palette | Deep navy `#0F172A` structure · premium **emerald** accent `#047857` / `#10B981` on a light `#F8FAFC` canvas |
| Type | **IBM Plex Sans** (UI/body) + **IBM Plex Serif** (display headings) + IBM Plex Mono (data labels) |
| Signature | Animated hero "equity curve" that draws on load — a client growth trajectory |
| Section order | Enterprise Gateway: Hero → Trust bar → Services → "Pick your role" → Process → Results → Team → Contact |
| Motion | Standard: scroll reveals + count-ups, all disabled under `prefers-reduced-motion` |

### Market research that shaped it

Local competitors (Paradigma.Ukraine, PwC Ukraine, Wellfinance, EBS, Kovba,
BURO) mostly read as dated and template-driven, and many are single-language.
Global best-in-class finance sites win with restrained navy/green palettes, a
hero that states *who you help + the transformation*, credentials and
case-study metrics as trust anchors, one repeated CTA (book a consultation),
and flawless mobile. This build leans into all of those, plus a genuine **UA/EN
switch** as a differentiator for firms courting international / investor
clients.

---

## Project structure

```
index.html                     # The whole page (semantic sections, data-i18n hooks)
src/input.css                  # Tailwind source + component/utility layers (design tokens)
dist/styles.css                # Compiled, minified CSS (committed — site works with no build)
tailwind.config.js             # Design tokens: colors, fonts, shadows, spacing
assets/
  favicon.svg
  js/
    i18n.js                    # UA/EN dictionary (source of truth for copy)
    main.js                    # Language toggle, scroll reveals, counters, mobile nav, form
design-system/finora/MASTER.md # Design source of truth
package.json
```

---

## Running & building

The site is static — `dist/styles.css` is committed, so you can just open
`index.html` in a browser or serve the folder:

```bash
npm run serve      # → http://localhost:4321
```

To edit styles, rebuild Tailwind (needs Node 18+):

```bash
npm install
npm run build      # one-off compile → dist/styles.css
npm run dev        # watch mode while editing
```

---

## Customizing

- **Copy (both languages):** edit `assets/js/i18n.js`. Every visible string has a
  key; the Ukrainian value there mirrors the static HTML fallback. Keep the two
  language objects in sync.
- **Brand name / contacts:** search `index.html` for `Finora`, `hello@finora.ua`,
  `+380 (00) 000-00-00`, and the footer/LinkedIn/Telegram links.
- **Colors & fonts:** `tailwind.config.js` (then `npm run build`).
- **Metrics & testimonial:** the `data-value` numbers in the Results section and
  the quote in `i18n.js` (`res.quote`) are illustrative — replace with real,
  verifiable figures.

### Contact form

The form is **front-end only** (validates and shows a confirmation; it does not
send anywhere). Wire `#lead-form` in `assets/js/main.js` to your backend,
Formspree, or a CRM/webhook before launch.

---

## Production notes

- **Fonts:** loaded from Google Fonts via `<link>` for convenience. For
  production and stricter EU/GDPR compliance, **self-host** the IBM Plex WOFF2
  files and drop the Google Fonts `<link>`.
- **Accessibility:** WCAG-minded — visible keyboard focus, 4.5:1+ text contrast,
  `aria` labels on icon buttons, `prefers-reduced-motion` respected, 44px+ touch
  targets, no horizontal scroll (verified at 375 / 768 / 1024 / 1440 px).
- **Analytics / SEO:** add your analytics snippet and a `sitemap.xml` /
  `robots.txt`; Open Graph tags and `lang` alternates are already in `<head>`.
