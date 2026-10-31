# Known Issues — MIDI.DRUM.pads

- `index.html` is a pointer page, not the app: it loads no script and links to the Sampler. The Launch Pad tile opens the Sampler directly (`display.json` `app`).
- `AUDIO.Sampler/libControl/Pads/Pads.jsx` defines `loadDrumSets` at module scope and never calls it (the live one is inside `useSamplerSets`). That file belongs to AUDIO.Sampler.
