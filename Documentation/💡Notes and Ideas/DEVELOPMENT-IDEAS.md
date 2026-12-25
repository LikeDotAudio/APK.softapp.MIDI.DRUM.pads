# Development ideas — MIDI.DRUM.pads

These ideas are visible in the files and the history. This page is not a plan. Roadmap items are only in the root `roadmap.htm`.

## A standalone pads module
The tile stays, so a standalone pads module could take it back by changing one field in `display.json`.

## One slot, no translation
Pad index, sequencer track index and sample key are the same number (`AUDIO.Sampler/libControl/Pads/useSamplerPads.js:13`). A mapping layer could drift. There is none.

## The pointer page describes itself
The page calls `APKSoftapp.describe()` so the help key explains that the controls are elsewhere. A pointer page can use the SDK as a signpost.
