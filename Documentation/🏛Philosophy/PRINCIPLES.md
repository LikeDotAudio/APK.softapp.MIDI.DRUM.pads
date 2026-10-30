# Principles — MIDI.DRUM.pads

This repository is a Launch Pad entry; the pads' code is kept once, in `AUDIO.Sampler/libControl/Pads/` (paths below are relative to `PODS/POD.THIN/Softapps/AUDIO/`). Ecosystem rules live in the APK.audio root's `Documentation/🏛Philosophy/` (Soft Apps laws in `Soft Apps/`).

| Principle | Kept by |
|---|---|
| **One home for the code; a copy is a fork.** The byte-identical `src/` copy was removed (LOOSE-synth-drum); the Sampler's `sources.json` lists `libControl/Pads/*` and its build compiles them. | `AUDIO.Sampler/sources.json` (lines 41–50), `AUDIO.Sampler/build.mjs` |
| **One slot, no translation.** Pad index = Sequencer track index = `OA_DRUM_SAMPLES` key; there is no mapping layer to drift. | `AUDIO.Sampler/libControl/Pads/useSamplerPads.js:13` ("THE INDEX INVARIANT") |
| **The wheel serves the sampler, not the organ.** A sprung pitch wheel is read as latching: a run to centre faster than `SPRING_SPEED` (12 units/ms) is the spring and is ignored. | `AUDIO.Sampler/libControl/Pads/useMidiPads.js:34`, `:70` |
| **Where the hand is, the pad is.** The numpad maps by grid position, not pad number; velocity comes from where the pad is struck (centre 100, edge 10). | `useKeyboardPads.js`, `useSamplerPads.js` |
| **The bus carries the assignment, in the grammar already spoken.** Pad samples go out as `APK.audio/Gui/DrumKit/<pad>/sample` because the OS bus reader and the BareMetal SPOG bridge already use that prefix. | `AUDIO.Sampler/libControl/Pads/useSamplerState.js:17`, `:69` |
| **Factory content is read-only.** Factory sets load but never delete. | `useSamplerSets.js:508` (`isFactorySet`) |
| **Keep going when the browser says no.** `localStorage` is wrapped in `try/catch`, a bad retained payload is skipped, missing Web MIDI is a status line. | `useSamplerSets.js`, `useSamplerState.js`, `useMidiPads.js` |

## Where it falls short
- The `display.json` entry (`index.html`) is an empty frame: it loads no script (Soft Apps Law 1 — the declared entry is not the app).
- `index.html` links `../../APK:FrontEnd/styles/apkos.css`, which does not exist.
- `display.json` declares `APK.audio/Gui/Display/Pads`; nothing publishes on it.
- `Pads.jsx` defines a module-scope `loadDrumSets` that is never called (the live one is inside `useSamplerSets`).
