# Architecture Notes — MIDI.DRUM.pads

- **Runtime shape**: plain browser scripts that assign to `window.*` and use the global `React`. They are concatenated and compiled by `AUDIO.Sampler` (`sources.json` lists `libControl/Pads/*`); this repository has no build of its own.
- **Bus**: per-pad sample assignment on `APK.audio/Gui/DrumKit/<pad>/sample` (`{name, folder}`, published and read back through the host's `useMqttPublish`/`useMqttMessages`); drum sets as shared state on `APK.audio/Gui/DrumSets`, mirrored to `localStorage.oaDrumSets`.
- **Host globals required**: `useOaPadGrid`, `oaPadNumbers`, `OA_DRUM_KIT`, `OA_DRUM_SAMPLES`, `OA_PAD_MAX`, `OA_PAD_COUNT`, `oaSetDrumSample`, `oaUpdateDrumSample`, `oaDecodeAudio`, `oaAudioCtx`, `oaRestoreKit`, `oaSetPitchBend`, `useMqttState`.
- **Index invariant**: pad index = Sequencer track index = `OA_DRUM_SAMPLES` key (`AUDIO.Sampler/libControl/Pads/useSamplerPads.js`).
- **MIDI**: Web MIDI; base note 36; `OA_MIDI_CAPTURED` lets a modal (the Pad Browser) take MIDI away from the pads.
