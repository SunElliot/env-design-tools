# EnvTools — Space Environment & Reliability Calculators

Free, browser-based space environment and reliability calculators. Seventh member of
the SatTools family, alongside
[SatTools](https://sunelliot.github.io/link-budget-calculator/) (communications),
[OrbitTools](https://sunelliot.github.io/orbit-design-tools/) (orbit design),
[EPSTools](https://sunelliot.github.io/eps-design-tools/) (power),
[ThermTools](https://sunelliot.github.io/thermal-design-tools/) (thermal),
[ADCSTools](https://sunelliot.github.io/adcs-design-tools/) (attitude control) and
[PropTools](https://sunelliot.github.io/prop-design-tools/) (propulsion & mass).
Same architecture: static multi-page site, shared `styles.css` / `i18n.js` (EN/中文) /
`share.js`, PWA service worker, zero backend — nothing leaves the browser.

## Tools

| Category | Tool | What it computes |
|---|---|---|
| Radiation | `tid.html` | Mission TID behind Al shielding by orbit, RDM, part-class verdict |
| Radiation | `seu.html` | Memory upsets/day by orbit & device class, MTBU, per-scrub upsets |
| Environment | `atomic-oxygen.html` | Ram AO fluence vs altitude, material erosion depth & survival check |
| Environment | `debris.html` | Poisson impact probability per size class (0.1 mm–10 cm) |
| Reliability | `reliability.html` | Series chain with single/hot/cold/2oo3 schemes → system R(t) |
| Reference | `reference.html` | Belts & SAA, doses by orbit, part classes, solar cycle, standards |

## Models & accuracy

All environment numbers are **order-of-magnitude engineering tables** (SHIELDOSE /
ORDEM / MASTER-class averages) for concept trades — formal analyses require
SPENVIS / OMERE / CREME96 / ORDEM with mission-specific models. Reliability assumes
exponential failures with perfect switching.

## Conventions (shared with the family)

- `?v=N` cache-busting on shared assets; `sw.js` `CACHE` bumped whenever any
  shipped file changes (cache-first service worker).
- EN/中文: static text via `DICT` in `i18n.js`, dynamic text via `t(en, zh)`,
  block content via `.en-only` / `.zh-only`.
- `share.js` serializes all id'd inputs into the URL for shareable calculations.
