# 🔍 Architecture audit — MIDI.DRUM.pads (2026-10-30)

Audited against the APK.audio multi-repo architecture standard: coupling, boundaries, duplication, contracts.
← [Audits](INDEX.md) · Improvements: [🛣Roadmap/IMPROVEMENTS.md](../%F0%9F%9B%A3Roadmap/IMPROVEMENTS.md)

## Bounded context
The launch tile and placeholder page for the Performance Pads. The pad code itself (10 window-global React modules: pads, Web MIDI, numpad, latching pitch wheel, drum sets) lives once, in `AUDIO.Sampler/libControl/Pads/`. Here: `display.json`, a 55-line static `index.html` with no script, and the wiki. 16 tracked files, all read.

## Context map
| Talks to | How (topic / endpoint / file / import) | Relationship |
|---|---|---|
| AUDIO.Sampler | `display.json` `app` = `APK:Softapps/AUDIO/AUDIO.Sampler/index.html`; `index.html` links `../AUDIO.Sampler/index.html`; README links the Sampler's Architecture "Bus" section for the pad contract | Downstream pointer; the Sampler owns code and contract |
| WEB.Frontend-Assets | `index.html` links `/FrontEnd/shared/apk-palette.css` | Conformist (shared palette) |
| OS launch grid | `display.json` (`Pipeline` / `01 · Event`) | Conformist |
| MQTT bus | none from this repo | — |

## Scorecard
| Category | Score (0–3) | Finding |
|---|---|---|
| Coupling & Cohesion | 3 | No code here; plain links to the Sampler and the shared palette. |
| Boundary Integrity | 3 | Nothing to adapt. |
| Duplication Control | 3 | No pad code, no copied topic table, no inline palette. |
| Testing & Contracts | 3 | `node --test` checks the tile target exists, the palette link, that the contract is linked not copied, and that the wiki stays current. |
| Change management | 3 | Wiki (ROADMAP, KNOWN_ISSUES, PRINCIPLES, ARCHITECTURE) matches the tree; the tile is retired into the Sampler reversibly (one `app` field). |
Score key: 3 meets the standard · 2 minor gaps · 1 significant gaps · 0 absent / violated.

## Findings
1. **Good: honest pointer.** `display.json` says the tile opens the Sampler, where the pads live; the page says the same and links there. Nothing pretends to work.

Delivered items: see [🌍Publishing/DELIVERY.md](../%F0%9F%8C%8DPublishing/DELIVERY.md) "Delivered from the 2026-10-30 audit".
