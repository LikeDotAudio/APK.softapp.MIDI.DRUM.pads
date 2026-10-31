// MIDI.DRUM.pads is a tile that opens the Sampler, and a pointer page.
// These checks keep the three things the 2026-10-30 audit found from coming back.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SOFTAPPS = path.resolve(HERE, '..', '..');           // PODS/POD.THIN/Softapps
const FRONTEND = path.resolve(SOFTAPPS, '..', 'WEB.Frontend-Assets', 'SRC', 'FrontEnd');
const read = (rel) => fs.readFileSync(path.join(HERE, rel), 'utf8');

test('the tile opens a page that exists (Soft Apps Law 1: the entry is the app)', () => {
  const d = JSON.parse(read('display.json'));
  assert.match(d.app, /^APK:Softapps\//);
  const target = path.join(SOFTAPPS, d.app.slice('APK:Softapps/'.length).split(/[?#]/)[0]);
  assert.ok(fs.existsSync(target), target);
  assert.equal(d.app, 'APK:Softapps/AUDIO/AUDIO.Sampler/index.html');
  assert.equal(d.topic, undefined, 'no topic: nothing here publishes');
});

test('the pointer page uses the shared palette, not an inline copy', () => {
  const html = read('index.html');
  assert.match(html, /href="\/FrontEnd\/shared\/apk-palette\.css"/);
  assert.doesNotMatch(html, /--pal-[a-z0-9-]+\s*:/, 'no palette literals inline');
  assert.doesNotMatch(html, /#[0-9a-fA-F]{3,6}\b|rgb\(/, 'no literal colours');
  if (fs.existsSync(FRONTEND)) assert.ok(fs.existsSync(path.join(FRONTEND, 'shared', 'apk-palette.css')));
  const sampler = html.match(/href="(\.\.\/AUDIO\.Sampler\/[^"]+)"/);
  assert.ok(sampler && fs.existsSync(path.join(HERE, sampler[1])), 'the Sampler link resolves');
});

test('the pad bus contract is linked to its owner, not copied', () => {
  const readme = read('README.md');
  assert.doesNotMatch(readme, /\|\s*`APK\.audio\/Gui\/DrumKit/, 'no topic table copied from the Sampler');
  assert.match(readme, /AUDIO\.Sampler\/Documentation\/.*ARCHITECTURE\.md#bus/);
});

test('the wiki no longer describes a snapshot, a topic or apkos.css', () => {
  assert.doesNotMatch(read('Documentation/🛣Roadmap/ROADMAP.md'), /Current state: a snapshot/);
  const known = read('Documentation/🔍Audits/KNOWN_ISSUES.md');
  assert.doesNotMatch(known, /apkos\.css|Gui\/Display\/Pads/);
});
