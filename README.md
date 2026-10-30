# MIDI.DRUM.pads

> 🟨 **Performance Pads** — the velocity-sensitive drum-pad surface of Sampler.Like.Audio, kept as its own softapp repository in the APK.audio ecosystem.

---

## 🧩 Architectural Role
* **Family**: AUDIO
* **Category**: Softapp — event input (pads, MIDI, keyboard, pitch wheel)
* **Pipeline Stage**: `01 · Event` (from `display.json`: group `Pipeline`, class `execution`)

---

## ⚙️ Repository Overview
`src/` holds ten browser components and hooks, each written as a plain script that hangs itself on `window` (`window.Pads`, `window.Pad`, `window.useMidiPads`, …) and uses the global `React`. There is no `package.json`, no build and no tests in this repository.

The same ten files, byte for byte, are what `AUDIO.Sampler` builds: they sit in `AUDIO.Sampler/libControl/Pads/` and are listed in `AUDIO.Sampler/sources.json`. That copy is the one that runs. This repository is a snapshot of it, and it cannot run on its own — the pads read globals the Sampler provides (`useOaPadGrid`, `oaPadNumbers`, `OA_DRUM_KIT`, `OA_DRUM_SAMPLES`, `OA_PAD_MAX`/`OA_PAD_COUNT`, `oaSetDrumSample`, `oaDecodeAudio`, `oaAudioCtx`, `useMqttState`/`useMqttPublish`/`useMqttMessages`).

| File | What it does |
|---|---|
| `src/Pads.jsx` | The pad grid: sample names, sets drop-up (mounted into the Sequencer's `#config-dropup-slot`), glow on `oa-drum-play` events |
| `src/Pad.jsx` | One pad button: hit, drag-and-drop a sample file onto it |
| `src/PadWave.jsx` | Faint waveform behind the label — the loaded sample, or the synth voice bounced to a buffer |
| `src/useSamplerPads.js` | Hit handling; velocity from where the pad was struck (centre = `centerVelocity` 100, edge = `edgeVelocity` 10) |
| `src/useMidiPads.js` | Web MIDI input: notes from `midiBase` (default 36) trigger pads; the hardware pitch wheel is read as a *latching* control |
| `src/useKeyboardPads.js` | Numpad keys map to the bottom-left grid cells in the same physical positions |
| `src/PitchWheel.jsx` | The on-screen pitch wheel under the pads, the same control as the hardware wheel; latches, ⟲ or double-click resets |
| `src/useSamplerState.js` | Tone root, per-pad velocities, MIDI base note, and the per-pad sample assignment on the bus |
| `src/useSamplerSets.js` | Drum sets: eight factory sets (`APK 404` … `APK 484`) plus user sets |
| `src/midiNoteName.js` | MIDI note number → name |

`index.html` is a static placeholder page (header only, empty `#app-viewport`); it does not load `src/`.

---

## 📡 What it publishes and reads

| Topic / store | Direction | Payload | Where |
|---|---|---|---|
| `APK.audio/Gui/DrumKit/<pad>/sample` | publish + read | `{ "name", "folder" }` per pad | `src/useSamplerState.js` |
| `APK.audio/Gui/DrumSets` | shared state (`useMqttState`) | `{ "items": { <setName>: [pad…] } }` | `src/useSamplerSets.js` |
| `localStorage.oaDrumSets` | local mirror of the user sets | same `items` object | `src/useSamplerSets.js` |
| `window` events | in: `oa-drum-play`, `oa-synth-rendered`; out: `oa-close-config` | — | `src/Pads.jsx`, `src/PadWave.jsx` |

`display.json` declares the window topic `APK.audio/Gui/Display/Pads`; no code in this repository publishes on it. The header of `src/useSamplerState.js` explains why the pad assignment lives on `Gui/DrumKit/…` and not under `Gui/Display/…`.

Factory sets fetch their samples from `./SampleLibrary/APK 4x4/…`, relative to the host page — that folder exists in `AUDIO.Sampler/SampleLibrary/`, not here.

---

## 🚀 Usage & Integration
* **Web Portal Entry**: `APK:Softapps/AUDIO/MIDI.DRUM.pads/index.html` (the `app` key of `display.json`; shows the placeholder page). The working pads are opened through **Sampler.Like.Audio** (`AUDIO.Sampler/index.html`).
* **Remote Repository**: https://github.com/LikeDotAudio/APK.softapp.MIDI.DRUM.pads
* **To change the pads**: edit `AUDIO.Sampler/libControl/Pads/` and rebuild the Sampler; copy the result here if this snapshot is to stay current.
* **Check**: `node --check src/*.js` parses the plain-JS hooks; the `.jsx` files are compiled only by the Sampler's build.

---

## 🧭 Philosophy
What the code actually holds to:

1. **One slot, no translation.** Pad index = Sequencer track index = key into `OA_DRUM_SAMPLES`; a sample loaded on a pad plays on its track because there is no mapping layer to drift (`src/useSamplerPads.js`, header "THE INDEX INVARIANT").
2. **The wheel serves the sampler, not the organ.** A sprung pitch wheel is read as latching: a run toward centre faster than `SPRING_SPEED` is the spring and is ignored, so a pad tuned by ear stays tuned (`src/useMidiPads.js`, `src/PitchWheel.jsx`).
3. **Where the hand is, the pad is.** The numpad maps by grid *position*, not pad number, so a 5 × 5 grid still fires under the same fingers (`src/useKeyboardPads.js`); velocity comes from where the pad is struck (`src/useSamplerPads.js`).
4. **The bus carries the assignment; the topic grammar is not renamed in one tree.** Pad samples go out as `APK.audio/Gui/DrumKit/<pad>/sample` because the OS bus reader and the BareMetal SPOG bridge already speak that prefix (`src/useSamplerState.js` header).
5. **Keep going when the browser says no.** Every `localStorage` read/write is in `try/catch`, a bad retained payload is skipped, a failed factory-sample fetch is logged and the next pad loads, and missing Web MIDI becomes a status line rather than a crash (`src/useSamplerSets.js`, `src/useSamplerState.js`, `src/useMidiPads.js`).
6. **Factory content is read-only.** Factory sets can be loaded but never deleted (`isFactorySet`, `src/useSamplerSets.js`).
7. **Imperative where React would churn.** Sequencer-driven glows set styles directly so 16th-note flashes do not re-render (`src/Pads.jsx`, `src/useMidiPads.js` `startGlow`).

Where this repository departs from the soft-app doctrine (`APK:Documentation/🏛Philosophy/Soft Apps/`): the entry point declared in `display.json` is not the app (Law 1), and the source is a second copy of another app's folder rather than one app with one name (Law 3).

---

## 📚 Documentation
See [Documentation/README.md](Documentation/README.md). Plans live in `APK:Documentation/🛣Roadmap/roadmap.htm`.

<!-- wiki:smoke -->
**Smoke test** — ✅ PASS 2/2 since 2026-10-30 12:51 EDT — [results](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/SMOKE.md)
<!-- /wiki:smoke -->
