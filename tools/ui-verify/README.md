# ui-verify

Headless verification harness for the December 2026 visual redesign. It is a
standalone package (own `package.json`, `puppeteer-core` + `axe-core`, uses the
system Chrome via `CHROME_PATH`) and is not part of the site bundle.

```
tools/ui-verify/run.sh origin/cursor/reclaim-v3-build-ba61   # everything → /tmp/ui-verify
```

Scripts:

| script | what it checks |
|---|---|
| `snapshot.mjs` | loads every route (static + every chapter slug) from a built `dist`, saves DOM text tokens, `innerText`, digit sequences, marker counts, text < 12px, tap targets < 44px, horizontal overflow, console errors, `<title>` and `<h1>`s |
| `diff.mjs` | hard gate: base text must be a subsequence of head text (nothing removed or reordered); extra head tokens and digits must be covered by the allowed strings in `allow.mjs` (brief §5 + strings computed from `src/data`); marker counts identical. `--copy-option` applies the Phase-6 replacements from `src/copy/home.js` first |
| `metrics.mjs` | responsive report (small text, tap targets, overflow, console errors, titles/h1s) |
| `axe.mjs` | axe-core on `/`, `/platform`, `/chapter/4`, `/analysis`, `/five-pillar-test`, `/candidates` at 1440 and 390 |
| `keyboard.mjs` | Tab sequence from load; menu focus-in, Tab trap, Escape-returns-focus, `inert` when closed |
| `shots.mjs` | full-page screenshots of the baseline route list at 1440 and 390 (capped at 6000px tall) |

Notes
- Third-party requests (member photos, analytics) are aborted so network-idle
  is reachable offline.
- Text comparison is case- and punctuation-insensitive so that CSS
  `text-transform` and splitting a paragraph into cards do not register as copy
  changes. Digit sequences are compared on the raw text.
