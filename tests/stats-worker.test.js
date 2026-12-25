'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const workerModule = import('../stats-worker/src/index.mjs');

const WRITE_TOKEN = 'write-token-for-tests';
const PARTNER_TOKEN = 'partner-token-for-tests';
const STORE_ID = '123e4567-e89b-42d3-a456-426614174000';
const EVENT_ID = '123e4567-e89b-42d3-a456-426614174001';
const GAME_ID = '123e4567-e89b-42d3-a456-426614174002';
const ORIGIN = 'https://magicalbob.github.io';
const hash = (token) => createHash('sha256').update(token).digest('hex');
const env = () => ({
  WRITE_TOKEN_HASH: hash(WRITE_TOKEN),
  PARTNER_TOKEN_HASH: hash(PARTNER_TOKEN),
  ALLOWED_ORIGIN: ORIGIN,
  STATS: new FakeD1(),
});

class FakeD1 {
  constructor() {
    this.storeId = null;
    this.events = new Map();
  }
  prepare(query) { return new FakeStatement(this, query); }
  async batch(statements) {
    for (const statement of statements) await statement.run();
  }
}

class FakeStatement {
  constructor(db, query) { this.db = db; this.query = query; this.args = []; }
  bind(...args) { this.args = args; return this; }
  async first() { return { store_id: this.db.storeId }; }
  async all() {
    return {
      results: [...this.db.events.values()]
        .sort((a, b) => a.sequence_number - b.sequence_number || a.event_id.localeCompare(b.event_id))
        .slice(0, this.args[0]),
    };
  }
  async run() {
    if (this.query.startsWith('UPDATE mailbox_state')) {
      if (this.db.storeId === null || this.db.storeId === this.args[1]) this.db.storeId = this.args[0];
    } else if (this.query.startsWith('INSERT OR IGNORE INTO events')) {
      const [event_id, sequence_number, occurred_at, game, game_id, turn_number, pick, relationship] = this.args;
      if (!this.db.events.has(event_id)) this.db.events.set(event_id, {
        event_id, sequence_number, occurred_at, game, game_id, turn_number, pick, relationship,
      });
    } else if (this.query.startsWith('DELETE FROM events')) {
      this.args.forEach((id) => this.db.events.delete(id));
    }
    return { success: true };
  }
}

function request(path, { method = 'GET', token, storeId, body } = {}) {
  const headers = { origin: ORIGIN };
  if (token) headers.authorization = 'Bearer ' + token;
  if (storeId) headers['x-store-id'] = storeId;
  if (body !== undefined) headers['content-type'] = 'application/json';
  return new Request('https://worker.example' + path, {
    method, headers, body: body === undefined ? undefined : JSON.stringify(body),
  });
}

const event = {
  eventId: EVENT_ID, sequence: 1, timestamp: '2026-12-24T18:00:00.000Z',
  game: 'pairs-family', gameId: GAME_ID, turn: 1, pick: 1, relationship: 'dad',
};

test('mailbox authenticates, de-duplicates, claims one partner store, and deletes only acknowledged events', async () => {
  const { default: worker } = await workerModule;
  const bindings = env();

  let response = await worker.fetch(request('/events', {
    method: 'POST', body: { events: [event] },
  }), bindings);
  assert.equal(response.status, 401);

  response = await worker.fetch(request('/events', {
    method: 'POST', token: WRITE_TOKEN, body: { events: [event] },
  }), bindings);
  assert.equal(response.status, 200);
  response = await worker.fetch(request('/events', {
    method: 'POST', token: WRITE_TOKEN, body: { events: [event] },
  }), bindings);
  assert.equal(response.status, 200);
  assert.equal(bindings.STATS.events.size, 1);

  response = await worker.fetch(request('/claim', {
    method: 'POST', token: PARTNER_TOKEN, body: { storeId: STORE_ID },
  }), bindings);
  assert.equal(response.status, 200);
  response = await worker.fetch(request('/claim', {
    method: 'POST', token: PARTNER_TOKEN,
    body: { storeId: '123e4567-e89b-42d3-a456-426614174003' },
  }), bindings);
  assert.equal(response.status, 409);

  response = await worker.fetch(request('/events', {
    token: PARTNER_TOKEN, storeId: STORE_ID,
  }), bindings);
  assert.equal(response.status, 200);
  const received = await response.json();
  assert.deepEqual(received.events, [event]);

  response = await worker.fetch(request('/ack', {
    method: 'POST', token: PARTNER_TOKEN, storeId: STORE_ID,
    body: { eventIds: [EVENT_ID] },
  }), bindings);
  assert.equal(response.status, 200);
  assert.equal(bindings.STATS.events.size, 0);

  response = await worker.fetch(request('/events', {
    token: PARTNER_TOKEN, storeId: STORE_ID,
  }), bindings);
  assert.deepEqual((await response.json()).events, []);
});

test('mailbox rejects invalid event fields and partner requests from an unclaimed store', async () => {
  const { default: worker } = await workerModule;
  const bindings = env();
  const invalid = { ...event, relationship: 'Robert' };
  let response = await worker.fetch(request('/events', {
    method: 'POST', token: WRITE_TOKEN, body: { events: [invalid] },
  }), bindings);
  assert.equal(response.status, 400);
  assert.equal(bindings.STATS.events.size, 0);

  response = await worker.fetch(request('/events', {
    token: PARTNER_TOKEN, storeId: STORE_ID,
  }), bindings);
  assert.equal(response.status, 403);
});

test('mailbox preflight allows the published Pages origin', async () => {
  const { default: worker } = await workerModule;
  const response = await worker.fetch(request('/events', { method: 'OPTIONS' }), env());
  assert.equal(response.status, 204);
  assert.equal(response.headers.get('access-control-allow-origin'), ORIGIN);
});
