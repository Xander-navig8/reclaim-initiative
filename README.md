# The Reclaim Initiative — Website

> **Reclaim Our Country. A Government You Own — Not One That Owns You.**

The official website for **The Reclaim Initiative** — a nonpartisan policy framework for liberty-first, transparency-driven, anti-corruption governance.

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
    ├── App.jsx                 # Routes and page composition
    ├── styles/
    │   ├── globals.css         # Resets, fonts (Inter + JetBrains Mono), animations
    │   └── theme.js            # Theme tokens (T) and brand strings
    ├── components/             # Shared UI components
    ├── pages/                  # Route-level pages
    └── data/                   # Content and analysis data
```

## Content sourcing

Headline copy and policy chapters are summarized from the working documents in
the Reclaim Initiative Data Room, in particular:

- *Reclaim Initiative Impact Summary* (chapter cross-references and impact figures)
- *Complete Platform PDD* (54 chapters across 9 parts in the source document; the site has 56 chapters since the December 2026 build added Ch 14 and Ch 43)
- *Executive Spine* and *One-page Doctrine*
- *Novelty Positioning and Cross-Partisan Appeal*

When the platform copy is finalized, edit the corresponding files in `src/data/` — the UI is data-driven.

## Theme

All colors and brand strings live in `src/styles/theme.js`. The palette uses a tri-color system (Yellow / Red / Blue) representing cross-partisan appeal.

| Token | Hex | Use |
| --- | --- | --- |
| `T.bg` | `#0B1220` | Page background |
| `T.surface` | `#131C2E` | Cards |
| `T.gold` | `#F4C430` | Primary accent (Reclaim Yellow) |
| `T.red` | `#E63946` | Action accent |
| `T.blue` | `#3B82F6` | Information accent |
| `T.text` | `#F5F1E8` | Body text |

## Notes

- Contact form is demo-only — wire to a CRM before going live.
- Replace `#` placeholder hrefs in the footer (Audit, Privacy, Terms, Accessibility) with real pages.
