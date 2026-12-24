# AGENTS.md

## Purpose

cGames is a small set of calm, touch-first games for one primary user
with learning difficulties and very few words. The human owner is the
product, accessibility and privacy decision maker. AI agents propose
and implement; they do not silently change product behaviour.

Read README.md and DECISIONS.md before changing code.

## Non-negotiables

- Large tap targets. No pointing, hovering, dragging, keyboard use or
  reading may be required to play.
- Calm and predictable. No timer, score, streaks, lives, fail message
  or time pressure, in the game or in the stats views.
- A mismatch gets no reaction: no sound, no message, no animation
  beyond the cards flipping back after the agreed delay. We do not
  reward an unsuccessful match.
- When sound is on, a match speaks the Yeah message, using the
  recorded clip where one exists. The Grown-ups "Show Yeah" toggle
  controls the written pop-up only and must never affect the spoken
  message. When sound is off, the game makes no speech or sound at
  all: no names, no Yeah, no win celebration. The written pop-up
  still follows Show Yeah.
- Recorded family voice clips are preferred. Text-to-speech is a
  fallback only and must not replace a recording that exists.
- Timings such as mismatch flip-back and auto-restart are product
  decisions. Do not tune them without human approval.

## Architecture

- Each app is one self-contained HTML file: Pairs-Family.html now,
  a partner stats app later. No variant files, no framework, no
  build step, no new dependency without human approval.
- Deployed as static files on GitHub Pages. Primary device is a
  Samsung Galaxy Tab A11+; a phone is used for testing only.
- The version shown in Grown-ups is the release version. Bump it
  deliberately, never as a drive-by edit.
- No accounts, ads, tracking or third-party analytics.

## Stats design: agreed, not yet implemented

- Stats record character-card clicks only, identified by relationship:
  dad, mum, brother, self. Never names, photos, card positions or
  location in stored stats.
- Cloudflare D1 is a transitory mailbox, not the database of record.
  Rows are deleted only after the partner app has committed them to
  its local IndexedDB store and acknowledged.
- Delivery is at-least-once with de-duplication by event ID, on both
  hops: game to mailbox, mailbox to partner app.
- The partner app claims the mailbox with a store ID. A copy opened
  in another browser or device must not be able to drain it.
- Tokens are entered by the human on the device and stored locally.
  Secrets never go in this repo.

## Change rules

- Smallest change that does the job. One behaviour change at a time.
- No drive-by refactoring, renaming or reformatting.
- Stop and ask the human before changing: user-visible behaviour,
  accessibility, sound or voice behaviour, what data is collected,
  where data is stored or deleted, authentication, file structure,
  dependencies, or anything in Non-negotiables above.
- If a request conflicts with this file or DECISIONS.md, say so
  explicitly and ask. Do not resolve the conflict silently.
- If a decision changes, update DECISIONS.md with the date and reason
  in the same commit. This file holds durable rules, not a changelog.

## Testing and definition of done

- Run npm test. Add or update a test for any invariant you touch.
- GitHub Actions must be green before merge.
- Report: files changed, behaviour changed, tests run, and manual
  checks still needed. Never claim device testing the human has not
  confirmed.
- Manual check on the tablet for anything touching layout, sound,
  fullscreen or storage.
