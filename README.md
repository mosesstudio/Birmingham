# Birmingham Auto Parts

Website for Birmingham Auto Parts — an independent motor factor and workshop at
107 Lea Village, Birmingham B33 9SQ.

## Strategy

The competitive advantage buried in the Google listing is that this is **both a
parts counter and a workshop at one address**. Chains sell you the part; garages
charge you to fit one they bought in. This site leads with that single idea —
_"The part's on the shelf. The fitter's out the back."_

- **Primary conversion goal:** a phone call to the counter (0121 784 2938),
  registration in hand. Secondary: directions / visit the shop.
- **Trust:** 4.3 from 244 Google reviews, and the fact that 65 reviewers
  specifically mention the staff.
- **Objection handled:** the listing carries visible criticism as well as
  praise, so the review section links out to all 244 rather than cherry-picking.

## Running it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # -> dist/
npm run preview
```

## Stack

React 18 + TypeScript + Vite, React Router. No UI framework — the design system
is hand-rolled CSS custom properties in `src/styles/base.css`.

## Content integrity

Every factual claim traces back to the supplied Google Business Profile. Nothing
was invented — no fake testimonials, prices, dates, certifications or staff names.

Reviews are quoted verbatim and attributed. Where the business needs to supply
information the listing does not contain, the site renders a visible amber
`NEEDED[...]` marker instead of filler. Current gaps:

| Area | Missing |
|---|---|
| Hours | Full weekly opening hours (only "opens 8 am Friday" is known) |
| Contact | Email address, social profiles |
| Delivery | Radius, timings, charges |
| Workshop | Labour rate, MOT price, re-test policy, warranty |
| Parts | Catalogue, brands stocked, trade account terms |
| About | Year established, owner names, team size |
| Legal | Privacy policy, terms |

Search `NEEDED[` to find them all. Copy in `src/data.ts`.

## Photography

Images in `public/img` are AI-generated art direction placeholders, colour-graded
to one look (warm tungsten / graphite). **Replace with real photography of the
shop, the counter, the team and the workshop before launch** — genuine photos of
this specific shop will outperform anything generic.

## Accessibility & SEO

- All text pairs verified at WCAG AA (≥4.5:1); large display type well beyond.
- Single `<h1>` per page, ordered headings, visible focus rings, skip link,
  `prefers-reduced-motion` honoured throughout.
- `AutoPartsStore` + `FAQPage` JSON-LD, per-page titles/descriptions within
  length limits, sitemap and robots.txt.

Domain in canonical URLs, sitemap and JSON-LD is a placeholder —
update `birminghamautoparts.co.uk` to the real domain at launch.
