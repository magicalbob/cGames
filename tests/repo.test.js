'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { ROOT, HTML_PATH } = require('./helpers');

const AUDIO = [
  'dad', 'mum', 'robert', 'chris',
  'yeah-daddy', 'yeah-mummy', 'yeah-bob', 'yeah-christopher',
  'whoo-whoo', 'well-done',
];
const html = fs.readFileSync(HTML_PATH, 'utf8');
const exists = (p) => fs.existsSync(path.join(ROOT, p));

function pngSize(file) {
  const b = fs.readFileSync(path.join(ROOT, file));
  assert.equal(b.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', file + ' is not a PNG');
  return b.readUInt32BE(16) + 'x' + b.readUInt32BE(20);
}

test('manifest.json is valid and its start page and icons exist with the right sizes', () => {
  const m = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
  assert.ok(m.name && m.short_name);
  assert.ok(exists(m.start_url), 'start_url file missing: ' + m.start_url);
  assert.ok(m.icons.length >= 2);
  for (const icon of m.icons) {
    assert.ok(exists(icon.src), 'missing icon ' + icon.src);
    assert.equal(pngSize(icon.src), icon.sizes, icon.src);
  }
});

test('apple-touch-icon.png is a real PNG', () => {
  assert.match(pngSize('apple-touch-icon.png'), /^\d+x\d+$/);
});

test('HTML links to files that exist (icon, apple icon, manifest)', () => {
  for (const m of html.matchAll(/<link [^>]*href="([^"]+)"/g)) {
    assert.ok(exists(m[1]), 'HTML links to missing file ' + m[1]);
  }
});

test('the game is self-contained: no external scripts, styles or images', () => {
  assert.doesNotMatch(html, /\b(src|href)="https?:\/\//);
});

test('partner stats app reads live data from its local store and has no synthetic demo data', () => {
  const stats = fs.readFileSync(path.join(ROOT, 'Stats-Partner.html'), 'utf8');
  assert.match(stats, /indexedDB\.open/);
  assert.match(stats, /cgames-partner-stats/);
  assert.match(stats, /\/claim/);
  assert.match(stats, /\/ack/);
  assert.match(stats, /cgames-stats-backup-v1/);
  assert.match(stats, /First pick of each game/);
  assert.match(stats, /First pick of a turn/);
  assert.match(stats, /First pair completed/);
  assert.match(stats, /Completion order/);
  assert.match(stats, /Matched-turn rate/);
  assert.doesNotMatch(stats, /\b(src|href)="https?:\/\//);
  assert.doesNotMatch(stats, /Example data only|synthetic example|example values/i);
});

test('game stats are opt-in, use an IndexedDB outbox and store relationship identifiers', () => {
  assert.match(html, /cgames-stats-outbox/);
  assert.match(html, /cgames_stats_write_token/);
  const recordStats = html.match(/function recordStatsClick\(card\)\{([\s\S]*?)\n  \}/);
  assert.ok(recordStats, 'stats click recorder is present');
  assert.match(html, /Dad:"dad",Mum:"mum",Robert:"brother",Chris:"self"/);
  assert.match(html, /game:"pairs-family",gameId:event\.gameId,turn:event\.turn,pick:event\.pick,relationship:event\.relationship/);
  assert.match(html, /if\(!settings\.url\|\|!settings\.token\) return/);
  assert.doesNotMatch(recordStats[1], /\b(label|name|photo|position|location)\s*:/i);
});

test('Cloudflare mailbox schema contains only the agreed event fields', () => {
  const migration = fs.readFileSync(path.join(ROOT, 'stats-worker/migrations/0001_init.sql'), 'utf8');
  assert.match(migration, /event_id TEXT PRIMARY KEY/);
  assert.match(migration, /sequence_number INTEGER NOT NULL/);
  assert.match(migration, /occurred_at TEXT NOT NULL/);
  assert.match(migration, /game_id TEXT NOT NULL/);
  assert.match(migration, /turn_number INTEGER NOT NULL/);
  assert.match(migration, /pick INTEGER NOT NULL CHECK \(pick IN \(0, 1, 2\)\)/);
  assert.match(migration, /relationship TEXT NOT NULL CHECK \(relationship IN \('dad', 'mum', 'brother', 'self'\)\)/);
  assert.doesNotMatch(migration, /name|photo|position|location|ip_address/i);
});

test('audio/ holds exactly the 10 expected clips, all real MP3 files', () => {
  const files = fs.readdirSync(path.join(ROOT, 'audio')).filter((f) => !f.startsWith('.')).sort();
  assert.deepEqual(files, AUDIO.map((n) => n + '.mp3').sort());
  for (const f of files) {
    const b = fs.readFileSync(path.join(ROOT, 'audio', f));
    assert.ok(b.length > 1000, f + ' is suspiciously small');
    const id3 = b.subarray(0, 3).toString('latin1') === 'ID3';
    const frame = b[0] === 0xff && (b[1] & 0xe0) === 0xe0;
    assert.ok(id3 || frame, f + ' does not look like an MP3');
  }
});

test('clips embedded in the HTML are identical to audio/*.mp3 (re-run embed_audio.py if this fails)', () => {
  const block = html.match(/var AUDIO_FILES = \{([\s\S]*?)\};/);
  assert.ok(block, 'AUDIO_FILES block not found in the HTML');
  const embedded = {};
  for (const m of block[1].matchAll(/"([a-z-]+)":\s*"data:audio\/mpeg;base64,([A-Za-z0-9+/=]+)"/g)) {
    embedded[m[1]] = Buffer.from(m[2], 'base64');
  }
  assert.deepEqual(Object.keys(embedded).sort(), [...AUDIO].sort());
  for (const name of AUDIO) {
    const onDisk = fs.readFileSync(path.join(ROOT, 'audio', name + '.mp3'));
    assert.ok(embedded[name].equals(onDisk), `${name}.mp3 differs from the copy embedded in the HTML`);
  }
});

test('four family photos are embedded as real JPEGs', () => {
  const items = html.match(/var ITEMS=\[([\s\S]*?)\];/);
  assert.ok(items, 'ITEMS list not found');
  const imgs = [...items[1].matchAll(/data:image\/jpeg;base64,([A-Za-z0-9+/=]+)/g)];
  assert.equal(imgs.length, 4);
  for (const m of imgs) {
    const b = Buffer.from(m[1], 'base64');
    assert.equal(b.subarray(0, 2).toString('hex'), 'ffd8');
  }
});

test('the HTML file stays a sensible size for a tablet (under 5 MB)', () => {
  assert.ok(fs.statSync(HTML_PATH).size < 5 * 1024 * 1024);
});
