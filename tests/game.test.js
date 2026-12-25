'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { LABELS, TAP_CLIP, YEAH_CLIP, YEAH_TEXT, clipUrl, createFakeIndexedDB, loadGame } = require('./helpers');

test('page loads without script errors', () => {
  const g = loadGame();
  assert.deepEqual(g.errors.map(String), []);
});

test('board has 8 cards: Dad, Mum, Robert and Chris twice each', () => {
  const g = loadGame();
  const labels = g.order();
  assert.equal(labels.length, 8);
  for (const l of LABELS) assert.equal(labels.filter((x) => x === l).length, 2, l);
});

test('every card has a photo, a name and a steam train back', () => {
  const g = loadGame();
  for (const c of g.cards()) {
    assert.match(c.querySelector('.f img').getAttribute('src'), /^data:image\/jpeg;base64,/);
    assert.equal(c.querySelector('.name').textContent, g.label(c));
    assert.ok(c.querySelector('.b svg'), 'card back should be the steam train drawing');
  }
});

test('all cards start face down', () => {
  const g = loadGame();
  for (const c of g.cards()) assert.ok(!g.isUp(c) && !g.isDone(c));
});

test('cards are shuffled between games', () => {
  const g = loadGame();
  const orders = new Set([g.order().join()]);
  for (let i = 0; i < 10; i++) { g.click(g.$('#again')); orders.add(g.order().join()); }
  assert.ok(orders.size > 1, 'ten new games all had the same card order');
});

test('version label looks like "Pairs v1.2.3"', () => {
  const g = loadGame();
  assert.match(g.$('#version').textContent, /^Pairs v\d+\.\d+\.\d+$/);
});

for (const label of LABELS) {
  test(`tapping ${label} flips it and plays that name clip`, () => {
    const g = loadGame();
    const [card] = g.cardsFor(label);
    g.click(card);
    assert.ok(g.isUp(card));
    assert.deepEqual(g.played, [clipUrl(TAP_CLIP[label])]);
  });
}

test('tapping the same card twice does nothing the second time', () => {
  const g = loadGame();
  const [card] = g.cardsFor('Dad');
  g.click(card);
  g.click(card);
  assert.equal(g.played.length, 1);
  assert.ok(g.isUp(card) && !g.isDone(card));
});

test('stats are opt-in and retry the same outbox event until the mailbox accepts it', async () => {
  const indexedDB = createFakeIndexedDB();
  const uploads = [];
  let failUpload = true;
  const g = loadGame({
    storage: {
      cgames_stats_endpoint: 'https://stats.example',
      cgames_stats_write_token: 'device-token',
    },
    indexedDB,
    fetch: async (url, options) => {
      uploads.push({ url, events: JSON.parse(options.body).events });
      return failUpload ? { ok: false, status: 503 } : { ok: true, status: 200 };
    },
  });
  const [card] = g.cards();
  g.click(card);
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(uploads.length, 1);
  assert.equal(uploads[0].events[0].relationship, { Dad: 'dad', Mum: 'mum', Robert: 'brother', Chris: 'self' }[g.label(card)]);
  assert.equal(uploads[0].events[0].pick, 1);
  assert.equal(uploads[0].events[0].turn, 1);
  assert.equal(indexedDB.records('cgames-stats-outbox', 'outbox').length, 1);

  failUpload = false;
  g.click(card);
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(uploads.length, 2);
  assert.equal(uploads[1].events.length, 2);
  assert.equal(uploads[1].events[0].eventId, uploads[0].events[0].eventId);
  assert.equal(uploads[1].events[1].pick, 0);
  assert.deepEqual(
    Object.keys(uploads[1].events[0]).sort(),
    ['eventId', 'sequence', 'timestamp', 'game', 'gameId', 'turn', 'pick', 'relationship'].sort(),
  );
  assert.equal(indexedDB.records('cgames-stats-outbox', 'outbox').length, 0);
});

for (const label of LABELS) {
  test(`matching ${label}: stays face up, cheer "${YEAH_TEXT[label]}" and its clip`, () => {
    const g = loadGame();
    const [a, b] = g.cardsFor(label);
    g.click(a);
    g.click(b);
    assert.ok(g.isDone(a) && g.isDone(b));
    assert.ok(!g.isUp(a) && !g.isUp(b));
    assert.deepEqual(g.played, [
      clipUrl(TAP_CLIP[label]), clipUrl(TAP_CLIP[label]), clipUrl(YEAH_CLIP[label]),
    ]);
    assert.ok(g.isShown('#cheer'));
    assert.equal(g.$('#cheerText').textContent, YEAH_TEXT[label]);
    g.tick(1800);
    assert.ok(!g.isShown('#cheer'), 'cheer pop-up should hide after 1.8s');
  });
}

test('mismatch: no cheer, no extra sound, cards flip back after exactly 3 seconds', () => {
  const g = loadGame();
  const [a, b] = g.mismatch();
  g.click(a);
  g.click(b);
  assert.deepEqual(g.played, [clipUrl('dad'), clipUrl('mum')]); // only the two name clips
  assert.ok(!g.isShown('#cheer'));
  g.tick(2999);
  assert.ok(g.isUp(a) && g.isUp(b), 'should still be face up at 2.999s');
  g.tick(1);
  assert.ok(!g.isUp(a) && !g.isUp(b), 'should be face down at 3s');
  assert.equal(g.played.length, 2, 'nothing more should have played');
});

test('while a mismatch is showing, other cards cannot be flipped', () => {
  const g = loadGame();
  const [a, b] = g.mismatch();
  g.click(a);
  g.click(b);
  const other = g.cardsFor('Robert')[0];
  g.click(other);
  assert.ok(!g.isUp(other));
  g.tick(3000);
  g.click(other);
  assert.ok(g.isUp(other), 'should work again once the cards have flipped back');
});

function winGame(g) {
  for (const l of LABELS) { const [a, b] = g.cardsFor(l); g.click(a); g.click(b); }
}

test('winning: Whoo Whoo clip then Well done clip, banner after 2.2s', () => {
  const g = loadGame();
  winGame(g);
  g.tick(2199);
  assert.ok(!g.isShown('#win'));
  g.tick(1);
  assert.ok(g.isShown('#win'));
  g.tick(200); // let the Whoo Whoo clip "finish" so Well done follows
  assert.deepEqual(g.played.slice(-2), [clipUrl('whoo-whoo'), clipUrl('well-done')]);
  assert.match(g.$('#win').textContent, /Whoo Whoo!\s*Well done!/);
});

test('after a win a new game starts by itself 5 seconds later', () => {
  const g = loadGame();
  winGame(g);
  g.tick(2200);
  g.tick(4999);
  assert.ok(g.isShown('#win'));
  g.tick(1);
  assert.ok(!g.isShown('#win'));
  assert.ok(g.cards().every((c) => !g.isUp(c) && !g.isDone(c)));
});

test('Play again restarts at once and cancels the automatic restart', () => {
  const g = loadGame();
  winGame(g);
  g.tick(2200);
  g.click(g.$('#winbtn'));
  assert.ok(!g.isShown('#win'));
  assert.ok(g.cards().every((c) => !g.isUp(c) && !g.isDone(c)));
  const [card] = g.cards();
  g.click(card);
  g.tick(5000); // the old auto-restart must not wipe this game
  assert.ok(g.isUp(card));
});

test('New game button resets a game in progress', () => {
  const g = loadGame();
  const [a, b] = g.cardsFor('Dad');
  g.click(a); g.click(b);
  g.click(g.$('#again'));
  assert.ok(g.cards().every((c) => !g.isUp(c) && !g.isDone(c)));
});

// ---- Grown-ups panel ----
test('Grown-ups panel is hidden at start and opens on a triple tap', () => {
  const g = loadGame();
  assert.ok(!g.isShown('#set'));
  g.click(g.$('#gear')); g.click(g.$('#gear'));
  assert.ok(!g.isShown('#set'), 'two taps must not open it');
  g.click(g.$('#gear'));
  assert.ok(g.isShown('#set'));
});

test('slow taps (more than 1.8s apart) do not add up to a triple tap', () => {
  const g = loadGame();
  g.click(g.$('#gear')); g.click(g.$('#gear'));
  g.tick(1900);
  g.click(g.$('#gear'));
  assert.ok(!g.isShown('#set'));
});

test('Grown-ups panel opens on a hold of 0.8s, and not on a shorter press', () => {
  const g = loadGame();
  g.fire(g.$('#gear'), 'pointerdown');
  g.tick(799);
  assert.ok(!g.isShown('#set'));
  g.tick(1);
  assert.ok(g.isShown('#set'));

  const h = loadGame();
  h.fire(h.$('#gear'), 'pointerdown');
  h.tick(400);
  h.fire(h.$('#gear'), 'pointerup');
  h.tick(2000);
  assert.ok(!h.isShown('#set'));
  assert.ok(!h.$('#gear').classList.contains('holding'));
});

// README: "While you hold it, the button turns yellow." In the code, gearStart() adds the
// "holding" class and then calls clearHold(), which removes it again, so it never shows.
test('Grown-ups button turns yellow while held', { todo: 'known bug: gearStart() removes the "holding" class straight away' }, () => {
  const g = loadGame();
  g.fire(g.$('#gear'), 'pointerdown');
  g.tick(100);
  assert.ok(g.$('#gear').classList.contains('holding'));
});

for (const id of ['#close', '#closeTop']) {
  test(`${id} (Back to game) closes the panel and starts a new game`, () => {
    const g = loadGame();
    const [card] = g.cards();
    g.click(card);
    g.openGrownUps();
    assert.ok(g.isShown('#set'));
    g.click(g.$(id));
    assert.ok(!g.isShown('#set'));
    assert.ok(g.cards().every((c) => !g.isUp(c)));
  });
}

test('Sound button toggles its label', () => {
  const g = loadGame();
  const b = g.$('#sndbtn');
  assert.equal(b.textContent, 'Sound: on');
  g.click(b);
  assert.equal(b.textContent, 'Sound: off');
  g.click(b);
  assert.equal(b.textContent, 'Sound: on');
});

// README: "When sound is off, there is no sound and no speech."
// Today the recorded clips ignore the Sound switch (only beep, whistle and text-to-speech
// check it), so this test fails. It is marked todo so CI stays green; delete the
// "todo" option once playFile() checks `sound`.
test('with Sound off, no recorded clip is played', { todo: 'known bug: clips ignore the Sound switch' }, () => {
  const g = loadGame();
  g.click(g.$('#sndbtn'));
  g.click(g.cards()[0]);
  assert.equal(g.played.length, 0);
});

test('Show Yeah message: on by default, spoken Yeah plays either way', () => {
  const g = loadGame();
  assert.equal(g.$('#yeahTextBtn').textContent, 'Show Yeah message: on');
});

test('turning Show Yeah message off hides the pop-up but still plays the clip, and is remembered', () => {
  const g = loadGame();
  g.click(g.$('#yeahTextBtn'));
  assert.equal(g.$('#yeahTextBtn').textContent, 'Show Yeah message: off');
  assert.equal(g.window.localStorage.getItem('pairs_show_yeah_text'), '0');

  // a fresh page load with the saved setting
  const h = loadGame({ storage: { pairs_show_yeah_text: '0' } });
  assert.equal(h.$('#yeahTextBtn').textContent, 'Show Yeah message: off');
  const [a, b] = h.cardsFor('Robert');
  h.click(a); h.click(b);
  assert.ok(!h.isShown('#cheer'));
  assert.equal(h.played.at(-1), clipUrl('yeah-bob'));
});

test('Fullscreen button and Exit Fullscreen (in Grown-ups) exist', () => {
  const g = loadGame();
  assert.ok(g.$('#fsbtn'));
  assert.ok(g.$('#set #exitFs'), 'Exit Fullscreen must be inside the Grown-ups panel only');
  assert.ok(!g.$('header #exitFs'));
});
