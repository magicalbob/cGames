# DECISIONS.md

This file records why cGames is the way it is. AGENTS.md holds the
durable rules; this file holds the reasoning and history behind them.

When a decision changes, do not delete the old entry. Mark it
Superseded, link to the new entry, and record the date and reason.
Personal and medical details do not belong in this file. Describe
functional needs only.

Status meanings:

- Implemented: in the current release.
- Agreed: decided, not yet implemented.
- Adopted: decided, no need to implement.
- Parked: discussed, not decided. Do not implement without a new
  decision entry.
- Superseded: replaced by a later decision.
- Rejected: considered and deliberately not done.

## Index

| ID | Decision | Status |
| --- | --- | --- |
| D001 | Tap-first interaction, no pointing or reading | Implemented |
| D002 | Calm play: no timer, score or failure | Implemented |
| D003 | Pairs is fixed at 8 cards, 4 family pairs | Implemented |
| D004 | A mismatch gets no reaction | Implemented |
| D005 | Spoken Yeah on every match | Implemented |
| D006 | Recorded family voice before synthetic voice | Implemented |
| D007 | Steam-train theme, win celebration, auto-restart | Implemented |
| D008 | One self-contained HTML file per app | Implemented |
| D009 | Static deployment, installed icon, version in Grown-ups | Implemented |
| D010 | Settings and fullscreen exit live in Grown-ups | Implemented |
| D011 | Small changes, tests, human approval gates | Adopted |
| D012 | Stats record relationship clicks only | Implemented |
| D013 | D1 is a transitory mailbox, partner app is the store | Implemented |
| D014 | Stats definitions fixed before collection starts | Implemented |
| D015 | Tokens on device, never in the repo | Implemented |
| D016 | GNU GPL v3.0 licence | Implemented |

## D001: Tap-first interaction, no pointing or reading

- Status: Implemented
- Recorded: 2026-12-24, from v1.0.0 development
- Context: The primary user cannot point to something or understand
  others pointing, and has very few words. Can tap large buttons.
- Decision: Every interaction is a tap on a large target. Nothing
  requires pointing, hovering, dragging, keyboard use, reading, or
  understanding spoken instructions.
- Consequences: Layouts stay simple and predictable. Features that
  need precise selection, menus during play, or text prompts are out
  of scope unless this decision is revisited.
- Revisit when: Observed use shows a new interaction is understood
  reliably, not merely tolerated.

## D002: Calm play: no timer, score or failure

- Status: Implemented
- Recorded: 2026-12-24, from v1.0.0 development
- Context: The games are for relaxed, repeatable play, often
  unsupervised for short periods.
- Decision: No timer, score, streaks, lives, levels, fail message or
  time pressure, in games or in stats views.
- Consequences: Engagement is measured by use and completion
  patterns, never presented to the player as performance.
- Revisit when: Never for the player-facing game without explicit
  human decision. Stats framing follows the same rule.

## D003: Pairs is fixed at 8 cards, 4 family pairs

- Status: Implemented
- Recorded: 2026-12-24, from v1.0.0 development
- Context: An earlier Pairs game ran for years on a Linux
  workstation. The family version keeps the same simple shape.
- Decision: Always 8 cards: dad, mum, brother and self, two of each,
  shuffled. No difficulty settings, no extra pairs, no variant files.
- Consequences: Every game is comparable in the stats. Variety comes
  from the shuffle and the voices, not from settings.
- Revisit when: Play becomes consistently too easy or too hard over
  weeks, evidenced by stats and observation together.

## D004: A mismatch gets no reaction

- Status: Implemented
- Recorded: 2026-12-24, from v1.0.0 development
- Context: Any sound, message or animation on a mismatch risks
  rewarding the unsuccessful match and encouraging repetition.
- Decision: On a mismatch, nothing is said and nothing is shown. The
  two cards flip back after about 3 seconds. Tapping a card still
  says its name, because naming is the point of the tap.
- Consequences: The only celebration in the game follows success.
  Agents must not add "try again" prompts, sad sounds or shake
  animations as helpful feedback.
- Revisit when: Observation shows mismatches cause confusion that
  silence makes worse.

## D005: Spoken Yeah on every match

- Status: Implemented
- Recorded: 2026-12-24, from v1.0.0 development
- Context: Spoken celebration is the reward. A written pop-up is
  optional and mainly for other people watching.
- Decision: Every match speaks the Yeah message for that person. The
  Grown-ups "Show Yeah" toggle controls the written pop-up only and
  must never disable the spoken message.
- Consequences: Toggle behaviour is an invariant and needs a test.
  Sound-off behaviour is separate and deliberate.
- Revisit when: The spoken message is observed to startle or annoy.

## D006: Recorded family voice before synthetic voice

- Status: Implemented
- Recorded: 2026-12-24, from v1.0.0 development
- Context: Familiar voices carry meaning that a synthetic voice does
  not. Clips were recorded separately: four names, four Yeah
  messages, Whoo Whoo and Well done.
- Decision: Recorded clips are the primary voice. Text-to-speech is
  a fallback for missing clips only, with an English voice preferred.
  Reloading voices must not replace a recording that exists.
- Consequences: Audio is embedded in the HTML file so the game works
  offline and as a single file. New phrases need new recordings or
  an explicit fallback decision.
- Revisit when: A future game needs phrases that cannot be recorded.

## D007: Steam-train theme, win celebration, auto-restart

- Status: Implemented
- Recorded: 2026-12-24, from v1.0.0 development
- Context: Steam trains and their sounds are a strong interest.
- Decision: Card backs and the app icon use a steam train. A win
  says Whoo Whoo and Well done, then a new game starts automatically
  after about 5 seconds.
- Consequences: The game is playable in a loop with no adult needed
  to restart it. Timings are product decisions, not tuning knobs.
- Revisit when: Auto-restart interrupts enjoyment of the finished
  game. An auto-restart toggle is parked, not decided.

## D008: One self-contained HTML file per app

- Status: Implemented
- Recorded: 2026-12-24, from v1.0.0 development
- Context: The games must run reliably on one tablet, offline, for
  years, maintained by one human with AI help.
- Decision: Each app is a single HTML file with embedded CSS,
  JavaScript and audio. No framework, no build step, no variant
  files. Icons and manifest are the only supporting files.
- Consequences: Files will be large and unfashionable. That is
  accepted. Simplicity of deployment and repair beats architecture.
- Revisit when: A single file becomes genuinely unmaintainable, with
  evidence, not preference.

## D009: Static deployment, installed icon, version in Grown-ups

- Status: Implemented
- Recorded: 2026-12-24
- Context: The primary device is a Samsung Galaxy Tab A11+. A phone
  is used for testing and for showing people the game.
- Decision: Deploy as static files on GitHub Pages. Install on the
  tablet from the steam-train icon. Show the release version in
  Grown-ups so the running version can be checked at a glance.
  v1.0.0 is the baseline release. Stats work is v1.1.0.
- Consequences: Updates arrive by refreshing the page, with browser
  caching as the known risk. The version line is how caching
  problems are diagnosed.
- Revisit when: GitHub Pages or the tablet platform changes under us.

## D010: Settings and fullscreen exit live in Grown-ups

- Status: Implemented
- Recorded: 2026-12-24, from v1.0.0 development
- Context: During play there should be nothing to tap except cards.
- Decision: Sound, voice, Show Yeah, fullscreen and its exit, and
  later stats controls, live behind the Grown-ups panel. Nothing in
  Grown-ups is required to play.
- Consequences: Accidental exits and setting changes during play are
  unlikely. Grown-ups may be cramped; the game may not.
- Revisit when: A setting is needed often enough during play to
  justify moving it, which would need its own decision.

## D011: Small changes, tests, human approval gates

- Status: Adopted
- Recorded: 2026-12-24
- Context: Development is one human working with AI agents. Drift
  is the main risk: small plausible changes accumulating away from
  the original intent.
- Decision: One behaviour change at a time, smallest diff that does
  the job, no drive-by refactoring. npm test and GitHub Actions must
  pass. The human approves anything touching behaviour,
  accessibility, sound, data, storage, authentication or structure.
  Device testing is only claimed when the human confirms it.
- Consequences: Progress is slower and more deliberate. That is the
  point.
- Revisit when: Never silently. This is the guard against drift.

## D012: Stats record relationship clicks only

- Status: Implemented
- Recorded: 2026-12-24
- Context: The purpose of stats is to see that the game is used,
  when it is used, success rates, improvement over time, and
  character preferences. Nothing more is needed.
- Decision: Record character-card clicks only, identified by
  relationship: dad, mum, brother, self. No names, photos, card
  positions, location, free text or Grown-ups clicks in stored
  stats. Display labels live in the partner app, not in the data.
- Consequences: Preference is read over many shuffled games, since
  position is deliberately not recorded. Test-device taps stay out
  because upload is enabled only where a token has been entered.
- Implementation: Pairs stores only relationship identifiers in an
  IndexedDB outbox when a mailbox URL and write token are present.
  The partner app stores raw events in its own IndexedDB database.
- Revisit when: A specific question cannot be answered from
  relationship clicks, and the extra data is justified in writing
  here first.

## D013: D1 is a transitory mailbox, partner app is the store

- Status: Implemented
- Recorded: 2026-12-24
- Context: Delivery must be as good as guaranteed and free, but
  there is no need for a permanent cloud database of a vulnerable
  person's activity.
- Decision: The game keeps an IndexedDB outbox and uploads batches
  to a Cloudflare Worker. D1 holds events only until the partner
  app downloads them, commits them to its own IndexedDB store, and
  acknowledges, at which point the Worker deletes them. Both hops
  are at-least-once with de-duplication by event ID. The partner
  app claims the mailbox with a store ID so a copy opened in
  another browser or device cannot drain it. D1 rows never expire.
- Consequences: Cloudflare holds nothing once delivery completes.
  The partner app must always be launched from the same icon, on
  the same device, at the same URL. Its store needs export and
  import backup, because permanent is in quotes.
- Implementation: The Worker inserts events idempotently and keeps
  them until the partner app commits them locally and acknowledges
  their IDs. The partner app exports/imports event backups without
  copying its mailbox claim ID.
- Revisit when: The partner store moves device, which is a
  deliberate claim reset, or a second permanent store is wanted.

## D014: Stats definitions fixed before collection starts

- Status: Implemented
- Recorded: 2026-12-24
- Context: Definitions invented after data arrives invite
  self-deception, and some data cannot be backfilled.
- Decision: Each click records event ID, sequence number, timestamp,
  game, game ID, turn, pick and relationship. Pick is 1 or 2 for
  turn selections, 0 for taps on face-up or matched cards. Success
  rate is matched turns divided by completed turns. A game completes
  when all four relationships are matched. Preference leads with
  first pick of game, first pick of turn, first pair completed and
  completion order, not total clicks. Improvement compares rolling
  28 days with the previous 28, always with sample sizes shown.
- Consequences: Incomplete turns count for usage and preference but
  not for success. Raw clicks are kept so definitions can be
  recomputed, but changes to definitions are recorded here.
- Implementation: The partner app derives the agreed turn, game,
  preference and rolling-period measures from the event fields.
  Period boundaries use UTC timestamps.
- Revisit when: A definition is shown to mislead, with the old
  definition kept visible for comparison.

## D015: Tokens on device, never in the repo

- Status: Implemented
- Recorded: 2026-12-24
- Context: The game is public on GitHub Pages, so anything in the
  HTML is public. The stats endpoint must still reject strangers.
- Decision: Separate write and partner tokens, generated randomly,
  entered by the human in Grown-ups or the partner app, stored
  locally on the device, hashed on the Worker. No secret, token or
  personal detail is ever committed to this repo.
- Consequences: Setting up a new device is a manual step. Accepted.
- Implementation: The game and partner app keep their respective
  raw tokens in local browser storage. The Worker receives only
  SHA-256 token hashes as Cloudflare secrets and hashes credentials
  before comparison.
- Revisit when: A second uploading device is genuinely needed.

## D016: GNU GPL v3.0 licence

- Status: Implemented
- Recorded: 2026-12-24
- Context: Other families may benefit from the same approach.
- Decision: The repo is licensed under GNU GPL v3.0. Family photos
  and voice recordings are personal assets, not a template for
  reuse, whatever the code licence says.
- Consequences: Code can be shared and adapted. Personal media
  should be replaced by anyone forking the project.
- Revisit when: Sharing the project more widely raises a problem
  the licence does not cover.

## Superseded and rejected

- Multiple variant HTML files for experiments: superseded by D008.
  Variants were removed; one file per app.
- Synthetic voice as the primary voice: superseded by D006.
- D1 as the permanent stats database with server-side charts:
  superseded by D013 on 2026-12-24. D1 is delivery only.
- Local storage as the stats outbox: superseded by the IndexedDB
  outbox in D013. Local storage remains for settings and tokens.
- Uploading every click as it happens: rejected. Batching with an
  outbox is more reliable and uses fewer requests.
- Recording names or card positions in stats: rejected by D012.

## Parked, not decided

Do not implement these without a new decision entry:

- Song-completion game using familiar songs and omitted last words.
- Request board or communication aid.
- Vocalisation log.
- Eye-gaze preference test.
- Auto-restart toggle in Grown-ups.
- Better family photos before wider sharing.
