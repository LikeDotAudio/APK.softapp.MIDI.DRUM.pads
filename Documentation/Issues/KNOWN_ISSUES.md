# Known Issues — MIDI.DRUM.pads

- `index.html` (the `app` in `display.json`) is a placeholder: it loads no script, so opening the softapp shows a header and an empty viewport.
- `index.html` links `../../APK:FrontEnd/styles/apkos.css`; no such folder exists relative to `Softapps/AUDIO/MIDI.DRUM.pads/`.
- `src/` is a byte-identical copy of `AUDIO.Sampler/libControl/Pads/`. Nothing keeps the two in step; the Sampler copy is the one that is built and run.
- `display.json` declares topic `APK.audio/Gui/Display/Pads`; nothing in this repository publishes on it.
- `src/Pads.jsx` defines `loadDrumSets` at module scope and never calls it (the live one is inside `useSamplerSets`).
