# The Reclaim Party — Website

> **Reclaim Our Country. A Government You Own — Not One That Owns You.**

The official campaign website for **The Reclaim Party** (2026 Edition) — a liberty-first, transparency-driven, anti-corruption governing platform.

Built with **React 18 + Vite**.

## Quick start

```bash
cd "/Users/alexanderherbold/reclaim-party-site"
npm install
npm run dev
```

The dev server runs at [http://localhost:5173](http://localhost:5173) and opens automatically.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build locally |

## Structure

```
reclaim-party-site/
├── index.html                  # Vite entry HTML, meta tags, OG cards
├── public/
│   └── favicon.svg             # Reclaim shield mark
└── src/
    ├── main.jsx                # React mount
    ├── App.jsx                 # Page layout (Nav → Hero → Pillars → Platform → Impact → Donate → Contact → Footer)
    ├── styles/
    │   ├── globals.css         # Resets, fonts (Inter + JetBrains Mono), animations
    │   └── theme.js            # Theme tokens (T) and brand strings
    ├── components/
    │   ├── Nav.jsx             # Sticky nav, scroll-aware blur
    │   ├── Hero.jsx            # Full-bleed hero, CTAs, key facts
    │   ├── Pillars.jsx         # The Six Pillars grid + shared SectionHeader
    │   ├── Platform.jsx        # Tabbed policy domains with expandable planks
    │   ├── Impact.jsx          # Impact stats + scrolling fact ticker
    │   ├── Donate.jsx          # Tiered + custom + recurring donation form
    │   ├── Contact.jsx         # Routed contact form
    │   └── Footer.jsx          # Links, FEC disclaimer
    └── data/
        ├── pillars.js          # The Six Pillars
        ├── platform.js         # Platform domains + planks (sourced from the Reclaim Party Complete Platform 2026)
        └── impact.js           # Impact statistics + fact ticker
```

## Content sourcing

Headline copy and platform planks are summarized from the working documents in
`/Users/alexanderherbold/Reclaim Party Data Room/`, in particular:

- *Reclaim Party Impact Summary* (chapter cross-references and impact figures)
- *Equity Party Comprehensive Platform PDD*
- *Equity Party Executive Spine* and *One-page Doctrine*
- *Equity Party Novelty Positioning and Cross-Partisan Appeal*

When the platform copy is finalized, edit `src/data/platform.js`,
`src/data/pillars.js`, and `src/data/impact.js` — the UI is data-driven.

## Theme

All colors and brand strings live in `src/styles/theme.js`. The palette:

| Token | Hex | Use |
| --- | --- | --- |
| `T.bg` | `#0B1220` | Page background |
| `T.surface` | `#131C2E` | Cards |
| `T.gold` | `#D4AF37` | Primary accent (Reclaim) |
| `T.crimson` | `#D7263D` | Action accent |
| `T.steel` | `#4A9DBE` | Information accent |
| `T.sage` | `#89A673` | Growth/economy accent |
| `T.text` | `#F5F1E8` | Body text |

## Notes

- Donate and Contact forms are demo-only — wire to a payment processor (e.g. Stripe / ActBlue) and a CRM before going live.
- All FEC compliance text is placeholder. Have a campaign finance attorney review before fundraising.
- Replace `#` placeholder hrefs in the footer (Audit, FEC Filings, Privacy, Terms, Accessibility) with real pages.
