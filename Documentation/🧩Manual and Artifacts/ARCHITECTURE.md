# Architecture — MIDI.DRUM.pads

## Use
The Launch Pad entry **Performance Pads** (🟨) opens `index.html`, a header over an empty viewport. The working pads are in **Sampler.Like.Audio** (`AUDIO.Sampler/index.html`): hit a pad (velocity by strike position), play it from a MIDI controller (notes from base 36), the numpad, or the on-screen pitch wheel; drop a sample file on a pad; pick a drum set from the drop-up (eight factory sets `APK 404` … `APK 484` plus user sets).

## Files here
| File | Role |
|---|---|
| `display.json` | Manifest: `id: Pads`, group `Pipeline` / `01 · Event`, `app` → `index.html`, declared topic `APK.audio/Gui/Display/Pads`. |
| `index.html` | Static placeholder; no script. |

## The code (in `AUDIO.Sampler/libControl/Pads/`)
- **Runtime shape**: plain browser scripts that assign to `window.*` and use the global `React`, concatenated and compiled by the Sampler's `build.mjs` from `sources.json`. No build here.
- **Bus**: per-pad sample assignment on `APK.audio/Gui/DrumKit/<pad>/sample` (`{name, folder}`, published and read back through the host's `useMqttPublish` / `useMqttMessages`); drum sets as shared state on `APK.audio/Gui/DrumSets`, mirrored to `localStorage.oaDrumSets`.
- **Window events**: in `oa-drum-play` (sequencer glow), `oa-synth-rendered` (waveform); out `oa-close-config`.
- **Host globals required**: `useOaPadGrid`, `oaPadNumbers`, `OA_DRUM_KIT`, `OA_DRUM_SAMPLES`, `OA_PAD_MAX`, `OA_PAD_COUNT`, `oaSetDrumSample`, `oaUpdateDrumSample`, `oaDecodeAudio`, `oaAudioCtx`, `oaRestoreKit`, `oaSetPitchBend`, `useMqttState`.
- **MIDI**: Web MIDI; `OA_MIDI_CAPTURED` lets a modal (the Pad Browser) take MIDI away from the pads.
- **Samples**: factory sets fetch `./SampleLibrary/APK 4x4/…` relative to the host page — `AUDIO.Sampler/SampleLibrary/`.
