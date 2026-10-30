# Delivery — MIDI.DRUM.pads

## Build and test
Nothing here builds: two static files. The pads are built and tested by AUDIO.Sampler (`npm run build` → `node build.mjs`; `npm test`). `.apk.scripts/smoke.py` (root) checks HEAD is on origin and the page answers — see [SMOKE.md](../%F0%9F%A7%A9Manual%20and%20Artifacts/SMOKE.md). No CI workflow in this repo.

## Where it lands
- **apk.audio** — `https://apk.audio/APK:Softapps/AUDIO/MIDI.DRUM.pads/index.html` (the placeholder). The APK.audio root's `.github/workflows/ci.yml` uploads the Softapps tree with `PODS/POD.THIN/WEB.Frontend-Assets/.apk.scripts/deploy.py` on a push to the root's `main`; this repo reaches it through a submodule bump (`.apk.scripts/deploy_all.py`).
- **A node** — copied with the Softapps tree into WEB.Frontend-Assets (`/srv/www/Softapps`) and Storage-Portal (`DATABASE.server.SQL`, `:8080`). After an edit: `up-stack.sh WEB.Frontend-Assets` and `up-stack.sh DATABASE.server.SQL`.
- The working pads ship inside AUDIO.Sampler's bundles, by that repo's delivery.

## Not automated
The root submodule bump and node image rebuilds. Nothing checks that the Launch Pad entry opens working pads (it does not).

Repository: `https://github.com/LikeDotAudio/APK.softapp.MIDI.DRUM.pads`
