# Range Window Press

![Original Range Window Press histogram illustration](site/art/window.svg)

**A fictional ordinal-token index and real native interval selector.** Range Window Press is an independently authored editorial template and practical range-control demonstration. Three original distributions contain sixteen fixed synthetic bins. Select a bounded inclusive interval with two independent native range inputs, inspect exact count receipts and see the real SVG window. This is not a measurement, scientific dataset, real product filtering service, financial or health tool, or physical calibration.

## Contents

- [Intended live window press](https://brajesh31-dev.github.io/range-window-press/)
- [Window bench](site/lab.html)
- [Original specimen archive](site/archive.html)
- [Model](docs/MODEL.md)
- [Design](docs/DESIGN.md)
- [Accessibility](docs/ACCESSIBILITY.md)
- [Verification](docs/TESTING.md)
- [Provenance](docs/PROVENANCE.md)
- [Security](SECURITY.md) · [Contribution](CONTRIBUTING.md) · [Support](SUPPORT.md)

## Work with the selection

The native lower and upper range inputs select inclusive bin indices from zero to fifteen. The actual maximum of lower is the current upper value, and the actual minimum of upper is the current lower value. Each rail has its own dependent native limits. Equal endpoints are legal: one bin is selected. The model also clamps a directly supplied endpoint to the other bound rather than allowing crossing. Native values are read into a local FormData object solely to show an echo, not submitted.

| Specimen / interval | Selected tokens | Total | Excluded | Bins | Share |
|---|---:|---:|---:|---:|---:|
| Ridge / 3–9 | 41 | 55 | 14 | 7 | 74.5% |
| Ridge / 9–9 | 3 | 55 | 52 | 1 | 5.5% |
| Ridge / 9–15 | 14 | 55 | 41 | 7 | 25.5% |
| Ridge / 0–15 | 55 | 55 | 0 | 16 | 100.0% |
| Steps / 2–3 | 0 | 32 | 32 | 2 | 0.0% |

1. Start with Ridge, bins 3–9. The window x-position is 114 and its width is 210 in the SVG's coordinate space.
2. Focus the lower input and press End. Its current maximum is nine, so the endpoints meet at 9–9. The shaded area covers one bin and the count is three.
3. Focus upper and press End to extend to 9–15; Home returns it to the current lower bound. Undo restores the previous interval, including both native values and limits.
4. Load the full window preset, choose Steps and narrow to bins 2–3. Both bins have zero synthetic tokens. The selected region is still two bins wide, so zero selected count is different from an empty or invalid interval.
5. Reset restores Ridge 3–9, both inputs, the opening preset selector and empty undo history.

## Model and receipts

All distributions contain exactly sixteen nonnegative fixed counts. Selected mass is the sum of counts at indices from lower through upper inclusive. The number of bins is upper−lower+1, and excluded count is total minus selected. Share is 100 times selected divided by the fixed specimen total. The textual share rounds to one decimal only at presentation. Each authored distribution has a positive total. No statistical inference or physical scale is claimed.

The SVG window has x=24+30×lower and width=30×(upper−lower+1). All bars have x=28+30×index, width22 and height14×count; each rect also carries its exact bin/count/selection attributes. A zero-count bin has zero height but is still part of the selected range and exposed in the text ledger. No animation is needed to represent the values.

```mermaid
flowchart LR
 A[Two labelled native inputs] --> B[Dependent limits]
 C[Specimen and preset] --> D[Applied interval]
 B --> D
 D --> E[Inclusive token sum]
 D --> F[Exact SVG window]
 E --> G[Numeric receipts]
 D --> H[Local FormData echo]
 D --> I[Bounded undo history]
 I --> D
```

## Local development

Serve the site folder over local HTTP. No runtime packages, accounts, remote services, analytics or persistence are required. Node 24 runs the dependency-free model suite.

```sh
npm test
npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund playwright@1.62.1
CHROMIUM_PATH=/path/to/chromium npm run test:browser
```

The independent oracle expands each synthetic count into individual token indices and verifies all 408 possible specimen/interval combinations; another independently selects the nearest permissible endpoint for 16,320 attempts on every state. The hosted Chromium suite tests actual native values, min/max constraints, keyboard operation, focus, local FormData, preset touch, SVG span and zero-count selection at four widths and two motion settings. Pinned Pages and CodeQL workflows must pass before hosted availability is claimed.

## Scope and references

Official W3C WAI related-range guidance informs the endpoint principle; this independently written example uses two separately labelled native HTML ranges rather than custom overlaid thumbs. The public Framer Farveil listing informs only broad print-index hierarchy. Original data, code, copy and artwork were independently authored. No real measurement, assistive-technology certification, professional calibration, licensed template or package publication is asserted.

## Verified deployment checkpoint — 29 December 2026

- [Live Window Bench](https://brajesh31-dev.github.io/range-window-press/lab.html), published from the exact source checkpoint [427104f](https://github.com/brajesh31-dev/range-window-press/commit/427104f374975939675fde467f0d1c7c8f9b51f8).
- [Pages workflow](https://github.com/brajesh31-dev/range-window-press/actions/runs/52595192942) passed; the initial exact runtime [verification run](https://github.com/brajesh31-dev/range-window-press/actions/runs/52594820110) logged all six Node tests and eight Chromium width/motion journeys.
- [CodeQL coverage correction](https://github.com/brajesh31-dev/range-window-press/actions/runs/52595192673) extracted both runtime modules and both test scripts, including the two compact files omitted by the initial extractor; both language jobs uploaded results successfully. The workflow summary counts the two JavaScript application files and two Actions files; individual extraction lines also verify the two test files. No alert suppression or test weakening was used.
- Independent checks on the published model repeated all 408 intervals and 16,320 endpoint attempts against a separate prefix-sum and nearest-feasible-value oracle. Live browser verified Ridge 3–9 (41/55, SVG x114 width210); lower End yielded 9–9 (3/55, x294 width30); upper End yielded 9–15 (14/55, x294 width210); Undo restored the singleton. Steps 2–3 selected 0/32 (x84 width60), with the native local form echo matching. Reset restored the opening state.
- At inspection, `main` was the only branch, no open PRs or issues, and CodeQL, Dependabot, malware and secret-scanning lists showed zero open alerts. This is a point-in-time observation, not security certification. No registry or package publication is asserted.
