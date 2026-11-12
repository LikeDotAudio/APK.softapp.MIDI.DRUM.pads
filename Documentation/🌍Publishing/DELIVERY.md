# Delivery — MIDI.DRUM.pads

## Build and test
Nothing here builds: two static files. `node --test` (repo root, Node 20+) runs `test/pointer.test.mjs`. The pads are built and tested by AUDIO.Sampler (`npm run build` → `node build.mjs`; `npm test`). `.apk.scripts/smoke.py` (root) checks HEAD is on origin and the page answers — see [SMOKE.md](../%F0%9F%A7%A9Manual%20and%20Artifacts/SMOKE.md). No CI workflow in this repo; the check is the local `node --test`.

## Where it lands
- **apk.audio** — `https://apk.audio/APK:Softapps/AUDIO/MIDI.DRUM.pads/index.html` (the pointer page; the tile itself opens the Sampler). The APK.audio root's `.github/workflows/ci.yml` uploads the Softapps tree with `.apk.scripts/deploy.py (root)` on a push to the root's `main`; this repo reaches it through a submodule bump (`.apk.scripts/deploy_all.py`).
- **A node** — copied with the Softapps tree into WEB.Frontend-Assets (`/srv/www/Softapps`) and Storage-Portal (`DATABASE.server.SQL`, `:8080`). After an edit: `up-stack.sh WEB.Frontend-Assets` and `up-stack.sh DATABASE.server.SQL`.
- The working pads ship inside AUDIO.Sampler's bundles, by that repo's delivery.

## Not automated
The root submodule bump and node image rebuilds. `test/pointer.test.mjs` checks that the tile's `app` exists; nothing opens it in a browser.

Repository: `https://github.com/LikeDotAudio/APK.softapp.MIDI.DRUM.pads`

## Delivered from the 2026-10-30 audit
Part of the OS Launch Pad (tile **Performance Pads**) and, through it, of AUDIO.Sampler.
- **Stale wiki fixed** — ROADMAP "Current state" now says no pad code is here and the tile opens the Sampler; KNOWN_ISSUES drops the gone `display.json` topic and `apkos.css` link; PRINCIPLES "Where it falls short" and ARCHITECTURE match the tree. Verified by `test/pointer.test.mjs` ("the wiki no longer describes a snapshot, a topic or apkos.css").
- **Pad bus contract linked, not copied** — the README's topic/payload table is replaced by a link to AUDIO.Sampler's Architecture "Bus" section, the owner's own page; ARCHITECTURE links there too. Verified by `test/pointer.test.mjs`.
- **Tile retired into the Sampler (reversible)** — `display.json` `app` is now `APK:Softapps/AUDIO/AUDIO.Sampler/index.html`, so Performance Pads opens working pads (Soft Apps Law 1); the tile and repo are kept, so a standalone pads module can take the tile back by changing one field. `index.html` stays as a pointer page for a direct visit. Verified: `test/pointer.test.mjs` (target exists); the OS `Apps/Web/sound-site/sound-site.test.js` still passes 4/4. The Launch Pad snapshot `OS/system/project-apps.json` picks up the new `app` when WEB.OsApi next writes its snapshots (handoff filed).
- **Shared palette** — the inline Tier 1/Tier 2 palette block is replaced by `<link rel="stylesheet" href="/FrontEnd/shared/apk-palette.css">` (WEB.Frontend-Assets, foundation W09); only layout CSS stays local. Verified by `test/pointer.test.mjs` (no literal colours left).
- **WS-07 brand accent as an rgb() literal** (from the SDK/contracts audit, LOOSE-sdk-midi-drum-pads) — `index.html`'s `--pal-orange: rgb(244, 144, 44)` went with the inline palette block (commit 9d88cd0); the accent now comes from `/FrontEnd/shared/apk-palette.css`, which `apk-palette.test.js` holds to `contracts/tokens/brand.json`. Verified: `grep -nE 'rgba?\(\s*244\s*,\s*144\s*,\s*44|#f4902c' index.html` is empty; `test/pointer.test.mjs` fails on any literal colour; root `check_brand_colour.py` ok (974 ≤ baseline 1002).

## Delivered 2026-11-11 – 2026-11-12

From this repository's own commits (the commit message is the record):

- vendor: apk-contracts web bundle refreshed from contracts/generated/web (report.ts: LogLine + ProblemRecord, System/Problems family) (`6516549`)
- vendor/apk-softapp: re-vendored — every problem card is reported through the SDK (ROAD-3695 step 2) (`ed122ce`)
- vendor: apk-contracts web bundle refreshed from contracts/generated/web (five report codes, ROAD-3695; unit-gate, ROAD-3684) (`8b559fa`)
- re-vendor apk-contracts web bundle: contracts 2.4.0 retires APK.audio/Tests/{suite} (ROAD-3729) (`1b6ac9c`)
- vendor: apk-contracts re-vendored (contracts gained the youtube_audio problem codes, root f013ba68a) (`f2bdbc3`)
- vendor/apk-contracts: refresh to contracts/generated/web after ROAD-3759 (contracts split; CHAT_TOPIC origin note) (`5be2567`)
- vendor: apk-softapp / apk-table re-joined from their parts (one GENERATED banner line; ROAD-3762) (`c19c8aa`)

## Releases
- **Released `2.0.0`, tag `v2.0.0`** (2026-11-01, ROAD-3452, the owner's V2) — no SDK pin; every manifest says 2.0.0; GitHub release `v2.0.0`.
