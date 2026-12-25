'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM, VirtualConsole } = require('jsdom');
const { createFakeIndexedDB } = require('./helpers');

const HTML = fs.readFileSync(path.join(__dirname, '..', 'Stats-Partner.html'), 'utf8');

function fakeIndexedDB(events) {
  const stores = new Map();
  const db = {
    objectStoreNames: { contains: (name) => stores.has(name) },
    createObjectStore(name, options) {
      const records = new Map();
      if (name === 'events') events.forEach((event) => records.set(event[options.keyPath], event));
      stores.set(name, records);
    },
    transaction() {
      return {
        objectStore(name) {
          return {
            getAll() {
              const request = {};
              queueMicrotask(() => {
                request.result = [...stores.get(name).values()];
                if (request.onsuccess) request.onsuccess();
              });
              return request;
            },
          };
        },
      };
    },
  };
  return {
    open() {
      const request = {};
      queueMicrotask(() => {
        request.result = db;
        if (request.onupgradeneeded) request.onupgradeneeded();
        queueMicrotask(() => { if (request.onsuccess) request.onsuccess(); });
      });
      return request;
    },
  };
}

function fixtureEvents() {
  const events = [];
  let sequence = 0;
  let id = 0;
  function addGame(relationships, daysAgo, gameNum) {
    const gameId = `00000000-0000-4000-8000-${String(gameNum).padStart(12, '0')}`;
    const timestamp = new Date(Date.now() - daysAgo * 86400000).toISOString();
    relationships.forEach((relationship, index) => {
      for (const pick of [1, 2]) {
        id++;
        sequence++;
        events.push({
          eventId: `00000000-0000-4000-8000-${String(1000 + id).padStart(12, '0')}`,
          sequence, timestamp, game: 'pairs-family', gameId, turn: index + 1, pick, relationship,
        });
      }
    });
  }
  addGame(['dad', 'mum', 'brother', 'self'], 3, 1);
  addGame(['mum', 'dad', 'self', 'brother'], 3, 2);
  const gameId = '00000000-0000-4000-8000-000000000003';
  for (const [turn, pick, relationship] of [[1, 1, 'dad'], [1, 2, 'mum'], [2, 1, 'self']]) {
    id++;
    sequence++;
    events.push({
      eventId: `00000000-0000-4000-8000-${String(1000 + id).padStart(12, '0')}`,
      sequence, timestamp: new Date(Date.now() - 3 * 86400000).toISOString(),
      game: 'pairs-family', gameId, turn, pick, relationship,
    });
  }
  addGame(['self', 'brother', 'mum', 'dad'], 32, 4);
  return events;
}

test('partner dashboard derives live completion, turn-rate, incomplete-turn preference and order', async () => {
  const errors = [];
  const console = new VirtualConsole();
  console.on('jsdomError', (error) => errors.push(error));
  const dom = new JSDOM(HTML, {
    runScripts: 'dangerously',
    url: 'https://example.test/Stats-Partner.html',
    virtualConsole: console,
    beforeParse(window) { window.indexedDB = fakeIndexedDB(fixtureEvents()); },
  });
  await new Promise((resolve) => setTimeout(resolve, 20));
  const doc = dom.window.document;
  assert.deepEqual(errors.map(String), []);
  assert.equal(doc.querySelector('#gamesCurrent').textContent, '2');
  assert.equal(doc.querySelector('#gamesPrevious').textContent, '1');
  assert.equal(doc.querySelector('#turnsCurrent').textContent, '8 / 9');
  assert.equal(doc.querySelector('#rateMetric').textContent, '89%');
  assert.match(doc.querySelector('#firstGameNote').textContent, /across 3 games/);
  assert.match(doc.querySelector('#firstTurnNote').textContent, /across 10 completed or incomplete turns/);
  assert.match(doc.querySelector('#firstPairNote').textContent, /across 2 games with a match/);
  const dadOrder = doc.querySelector('#completionOrder tr');
  assert.deepEqual([...dadOrder.querySelectorAll('td')].map((cell) => cell.textContent), ['1', '1', '0', '0']);
  dom.window.close();
});

test('partner persists downloaded events before acknowledging the mailbox batch', async () => {
  const indexedDB = createFakeIndexedDB();
  const event = {
    eventId: '00000000-0000-4000-8000-000000000101',
    sequence: 1,
    timestamp: new Date().toISOString(),
    game: 'pairs-family',
    gameId: '00000000-0000-4000-8000-000000000102',
    turn: 1,
    pick: 1,
    relationship: 'dad',
  };
  const calls = [];
  const errors = [];
  const console = new VirtualConsole();
  console.on('jsdomError', (error) => errors.push(error));
  const dom = new JSDOM(HTML, {
    runScripts: 'dangerously',
    url: 'https://example.test/Stats-Partner.html',
    virtualConsole: console,
    beforeParse(window) {
      window.indexedDB = indexedDB;
      window.localStorage.setItem('cgames_stats_endpoint', 'https://stats.example');
      window.localStorage.setItem('cgames_stats_partner_token', 'partner-token');
      window.fetch = async (url, options = {}) => {
        const path = new URL(url).pathname;
        calls.push(path);
        if (path === '/claim') return { ok: true, status: 200, json: async () => ({ claimed: true }) };
        if (path === '/events') return { ok: true, status: 200, json: async () => ({ events: [event] }) };
        if (path === '/ack') {
          assert.equal(indexedDB.records('cgames-partner-stats', 'events').length, 1);
          assert.deepEqual(JSON.parse(options.body), { eventIds: [event.eventId] });
          return { ok: true, status: 200, json: async () => ({ acknowledged: 1 }) };
        }
        throw new Error('Unexpected request ' + path);
      };
    },
  });
  await new Promise((resolve) => setTimeout(resolve, 10));
  dom.window.document.querySelector('#sync').click();
  await new Promise((resolve) => setTimeout(resolve, 20));
  assert.deepEqual(errors.map(String), []);
  assert.deepEqual(calls, ['/claim', '/events', '/ack']);
  assert.equal(indexedDB.records('cgames-partner-stats', 'events')[0].eventId, event.eventId);
  assert.match(dom.window.document.querySelector('#status').textContent, /acknowledged them/);
  dom.window.close();
});
