# Architecture — MIDI.DRUM.pads

## Use
The Launch Pad entry **Performance Pads** (🟨) opens **Sampler.Like.Audio** (`AUDIO.Sampler/index.html`), where the pads are: hit a pad (velocity by strike position), play it from a MIDI controller (notes from base 36), the numpad, or the on-screen pitch wheel; drop a sample file on a pad; pick a drum set from the drop-up (eight factory sets `APK 404` … `APK 484` plus user sets).

## Files here
| File | Role |
|---|---|
| `display.json` | Manifest: `id: Pads`, group `Pipeline` / `01 · Event`, `app` → `APK:Softapps/AUDIO/AUDIO.Sampler/index.html`; no `topic`. |
| `index.html` | Static pointer page to the Sampler; no script. |

## The code (in `AUDIO.Sampler/libControl/Pads/`)
- **Runtime shape**: plain browser scripts that assign to `window.*` and use the global `React`, concatenated and compiled by the Sampler's `build.mjs` from `sources.json`. No build here.
- **Bus and window events**: owned and documented by AUDIO.Sampler — [Architecture, "Bus"](../../../AUDIO.Sampler/Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/ARCHITECTURE.md#bus). Not copied here.
- **Host globals required**: `useOaPadGrid`, `oaPadNumbers`, `OA_DRUM_KIT`, `OA_DRUM_SAMPLES`, `OA_PAD_MAX`, `OA_PAD_COUNT`, `oaSetDrumSample`, `oaUpdateDrumSample`, `oaDecodeAudio`, `oaAudioCtx`, `oaRestoreKit`, `oaSetPitchBend`, `useMqttState`.
- **MIDI**: Web MIDI; `OA_MIDI_CAPTURED` lets a modal (the Pad Browser) take MIDI away from the pads.
- **Samples**: factory sets fetch `./SampleLibrary/APK 4x4/…` relative to the host page — `AUDIO.Sampler/SampleLibrary/`.
