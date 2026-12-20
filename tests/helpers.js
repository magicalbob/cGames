'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM, VirtualConsole } = require('jsdom');
const FakeTimers = require('@sinonjs/fake-timers');

const ROOT = path.join(__dirname, '..');
const HTML_PATH = path.join(ROOT, 'Pairs-Family.html');

const LABELS = ['Dad', 'Mum', 'Robert', 'Chris'];
// card label -> clip said when the card is tapped
const TAP_CLIP = { Dad: 'dad', Mum: 'mum', Robert: 'robert', Chris: 'chris' };
// card label -> clip said when a pair is matched
const YEAH_CLIP = {
  Dad: 'yeah-daddy', Mum: 'yeah-mummy', Robert: 'yeah-bob', Chris: 'yeah-christopher',
};
const YEAH_TEXT = {
  Dad: 'Yeah Daddy!', Mum: 'Yeah Mummy!', Robert: 'Yeah Bob!', Chris: 'Yeah Christopher!',
};

// The exact data: URL the game should use for a clip, built from audio/<name>.mp3
function clipUrl(name) {
  const bytes = fs.readFileSync(path.join(ROOT, 'audio', name + '.mp3'));
  return 'data:audio/mpeg;base64,' + bytes.toString('base64');
}

/**
 * Load the real game page in jsdom with fake timers and a fake Audio class.
 * Returns helpers for tapping cards and moving time forward.
 */
function loadGame({ storage = {} } = {}) {
  const html = fs.readFileSync(HTML_PATH, 'utf8');
  const played = []; // every audio source the game asked to play, in order
  const errors = [];
  let clock;

  const virtualConsole = new VirtualConsole();
  virtualConsole.on('jsdomError', (e) => errors.push(e));

  const dom = new JSDOM(html, {
    runScripts: 'dangerously',
    url: 'https://example.test/Pairs-Family.html',
    pretendToBeVisual: true,
    virtualConsole,
    beforeParse(window) {
      clock = FakeTimers.withGlobal(window).install({
        toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'],
      });
      for (const [k, v] of Object.entries(storage)) window.localStorage.setItem(k, v);
      // Fake Audio: records the source and "finishes" 50ms later
      window.Audio = class {
        constructor(src) { this.src = src; this.currentTime = 0; }
        play() {
          played.push(this.src);
          window.setTimeout(() => { if (this.onended) this.onended(); }, 50);
          return Promise.resolve();
        }
      };
    },
  });

  const { window } = dom;
  const doc = window.document;
  const $ = (sel) => doc.querySelector(sel);

  const game = {
    window, doc, played, errors, $,
    tick: (ms) => clock.tick(ms),
    cards: () => Array.from(doc.querySelectorAll('#board .card')),
    label: (card) => card.getAttribute('aria-label'),
    order: () => game.cards().map((c) => c.getAttribute('aria-label')),
    click(el) { el.dispatchEvent(new window.MouseEvent('click', { bubbles: true })); },
    fire(el, type) { el.dispatchEvent(new window.Event(type, { bubbles: true, cancelable: true })); },
    isUp: (card) => card.classList.contains('up'),
    isDone: (card) => card.classList.contains('done'),
    isShown: (sel) => $(sel).classList.contains('show'),
    cardsFor: (label) => game.cards().filter((c) => c.getAttribute('aria-label') === label),
    // two cards that do NOT match
    mismatch() {
      const a = game.cardsFor('Dad')[0];
      const b = game.cardsFor('Mum')[0];
      return [a, b];
    },
    clearPlayed() { played.length = 0; },
    openGrownUps() { for (let i = 0; i < 3; i++) game.click($('#gear')); },
  };
  return game;
}

module.exports = { ROOT, HTML_PATH, LABELS, TAP_CLIP, YEAH_CLIP, YEAH_TEXT, clipUrl, loadGame };
