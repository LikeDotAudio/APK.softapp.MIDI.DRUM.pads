# Character — MIDI.DRUM.pads

This repository is polite and strict. It tells you where the pads are, and its tests keep that promise.

## Its voice
The pointer page says `The pads live in the Sampler.` (`index.html:30`). It gives one link and does not pretend to be the app.

## What it cares about
* A tile must open working pads (`test/pointer.test.mjs:14`).
* No copy of the palette (`test/pointer.test.mjs:23`).
* No copy of the bus table (`test/pointer.test.mjs:33`).

## Scars
The test header says the checks `keep the three things the 2026-10-30 audit found from coming back` (`test/pointer.test.mjs:2`). The repository once held a byte identical copy of the pad folder.

## An odd choice
The pitch wheel does not spring back. The code reads a fast move to centre as the spring and ignores it (`AUDIO.Sampler/libControl/Pads/useMidiPads.js:23`). A pad tuned by ear stays tuned.
