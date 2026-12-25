# Contracts — MIDI.DRUM.pads

This repository publishes and reads no bus topic. It keeps a manifest, a pointer page and four checks.

## Manifest: `display.json`
| Key | Value | Kept by |
|---|---|---|
| `id` | `Pads` | `display.json:2` |
| `group`, `subGroup` | `Pipeline`, `01 · Event` | `display.json:5` |
| `class`, `kind` | `execution`, `web` | `display.json:8` |
| `app` | `APK:Softapps/AUDIO/AUDIO.Sampler/index.html` | `display.json:11` |
| `entry`, `tech` | `index.html`, `web` | `display.json:12` |
| `autostart` | `false` | `display.json:10` |

## Pointer page
* It links `/FrontEnd/shared/apk-palette.css` (`index.html:8`).
* It links `../AUDIO.Sampler/index.html` (`index.html:33`).
* It calls `APKSoftapp.describe()` with one problem code, `http_not_found` (`index.html:41`, `:67`).

## Checks (`test/pointer.test.mjs:14`)
* The `app` value must name a page that exists and must be the Sampler page. No `topic` may be declared.
* The pointer page must use the shared palette and must hold no literal colour.
* The README must link the pad bus contract and must not copy its table.
* The wiki must not describe a snapshot, a topic or `apkos.css` any more (`test/pointer.test.mjs:39`).

The page loads `vendor/apk-contracts/apk-contracts.global.js` and `vendor/apk-softapp/apk-softapp.js` (`index.html:38`).

## Owned elsewhere
The pad topics `APK.audio/Gui/DrumKit/<pad>/sample` and `APK.audio/Gui/DrumSets` belong to `AUDIO.Sampler`. See its [contracts](https://github.com/LikeDotAudio/APK.softapp.AUDIO.Sampler/tree/main/Documentation).

## Audit coverage
Read: `display.json`, `index.html`, `test/pointer.test.mjs`. Not read: `README.md`. `vendor/` is vendored code.
