cGames
Games for my son with learning difficulties, for playing on his tablet.

The first one is Pairs. A calm, touch-first matching game for one player. Other features and facilities can be added over time.

Pairs
Version: v1.1.0, shown at the top of the Grown-ups panel.

It works on a Samsung Galaxy Tab A11 tablet, a Samsung Galaxy S24 phone, an iPad (7th generation) and a MacBook. The A11 is the main device. Fullscreen has been tested working on the A11, the S24 and the MacBook.

Current production file: Pairs-Family.html

There is only one game file. Earlier Auto and ExternalAudio variants were removed. Auto-restart is in the main game.

Partner stats app: [Stats-Partner.html](https://magicalbob.github.io/cGames/Stats-Partner.html). It reads real events from its own IndexedDB store, downloads from the Cloudflare mailbox, and includes local JSON backup export/import. Stats are opt-in: enter the mailbox URL and write token in Grown-ups on the game device. The partner URL and token go in the partner app. Tokens are stored only in local browser storage.

Stats deployment
----------------

The static game and partner app are served from GitHub Pages. The mailbox Worker and D1 migration are in `stats-worker/`. The Worker is not deployed by GitHub Pages; a Cloudflare account must be configured before real stats can sync.

Run the Wrangler commands from `stats-worker/`.

1. Create a Cloudflare D1 database named `cgames-stats` with `npx wrangler d1 create cgames-stats`, then copy the returned database ID into `wrangler.toml`.
2. From `stats-worker/`, apply the migration with `npx wrangler d1 migrations apply cgames-stats --remote`.
3. Generate two different random 32-byte tokens on a trusted device, for example with `openssl rand -hex 32`. Keep the raw write and partner tokens in a password manager; never put them in this repository. For each token, calculate its SHA-256 hash locally with a trusted password manager or a local SHA-256 tool, then set the Worker secrets `WRITE_TOKEN_HASH` and `PARTNER_TOKEN_HASH` with `npx wrangler secret put`. The Worker compares hashes and never stores raw tokens.
4. Deploy the Worker with `npx wrangler deploy`. Its URL is the mailbox URL for both apps; its CORS origin is configured for `https://magicalbob.github.io`.
5. On the game device, enter the Worker URL and raw write token in Grown-ups. On the same browser and installed partner-app URL, enter the Worker URL and raw partner token, then choose Download new events.

The first partner browser to connect claims the mailbox. Do not copy its browser storage or open the partner app on another device. For a deliberate store move, first back up the local events and then reset `mailbox_state.store_id` in D1 before the new store claims it. The exported JSON backs up event data but intentionally does not copy the mailbox claim ID. Export backups regularly; the partner IndexedDB is the permanent store. Each successful sync saves events in the partner store before acknowledging them for deletion from D1.

What it is
Pairs shows a board of face-down cards. Each card has a steam train on the back. Chris likes trains, steam trains that go whoo whoo, so the train back and the train sound are part of the game, not just decoration.

Tap a card to turn it over. Tap a second card.

If the two cards match, they stay face up.
If they do not match, they turn back over after 3 seconds.
Find all the pairs to finish the game. The game starts again by itself.

The game uses four pairs of Christopher and his immediate family:

Dad
Mum
Robert
Chris
Each person appears twice, so always 8 cards in total. In portrait this is two columns and four rows. In landscape this is four columns and two rows.

Tapping a card says the family member's name, so the game links the picture, the tap, and the spoken name. Finding a match displays "Yeah" followed by the cheer name. Finishing the game links to the steam train again with a Whoo Whoo!

No reaction is given to an unsuccessful match as we don't want to reward that. On a mismatch there is no beep, no speech, and no pop-up. The two cards just turn back over after 3 seconds.

When two cards match, the game says Yeah followed by the family member's cheer name:

Dad: Yeah Daddy
Mum: Yeah Mummy
Robert: Yeah Bob
Chris: Yeah Christopher
The card label and the cheer name can be different, as with Robert and Bob, and Chris and Christopher. The card tap says Dad, Mum, Robert and Chris. The card label is Robert, the cheer is Yeah Bob. The card label is Chris, the cheer is Yeah Christopher.

How to play
Open Pairs-Family.html in a web browser, or tap the steam train icon on the A11 home screen.

Tap a card. It flips and says the name.
Tap a second card.
If they match, you hear Yeah Daddy, Yeah Mummy, Yeah Bob, or Yeah Christopher. If Show Yeah message is on, you also see the words in a big pop-up.
If they do not match, there is no reaction. The two cards just turn back over after 3 seconds.
Keep going until all pairs are found.
Tap Play again / New Game for a new shuffled game, or wait for it to restart by itself.
There is no timer, no score, and no fail message. The player can take as long as needed.

Once all matches are made the message "Whoo Whoo! Well done!" will be displayed. The Yeah cheer for the last pair is spoken first, then the Whoo Whoo steam train whistle, then Whoo Whoo!, then Well done.

The game starts a new game automatically about 5 seconds after the win screen. Tapping Play again during those 5 seconds restarts at once and cancels the automatic restart.

Controls
The header has three buttons:

Fullscreen: makes the game cover the whole screen. Exit fullscreen is in the Grown-ups section.
New game: shuffles the cards and starts again.
Grown-ups: labelled Grown-ups with a gear. Opens the Grown-ups panel. Hold it for about 0.8 seconds, or tap it 3 times quickly. The triple tap is the backup for Samsung phones where a long press opens the browser menu instead. While you hold it, the button turns yellow so you can see it working. This stops it being opened by accident during play.
Grown-ups panel
The version number, currently Pairs v1.1.0, is shown at the top of the panel.

Tap Back to game to return. There is a Back to game button at the top of the panel, the panel scrolls, and a sticky Back to game button at the bottom. Returning starts a new game, so the new settings apply at once.

Sound
Sound: on / off

When sound is on, the game plays sounds and speech. When sound is off, there is no sound and no speech.

Sounds are:

Short two-note beep on a match
Spoken Yeah Daddy, Yeah Mummy, Yeah Bob, Yeah Christopher on every match
Whoo Whoo steam train whistle on a win, made with Web Audio, plus spoken Whoo Whoo!, then Well done
Spoken name on each card tap
No sound at all on a mismatch, by design
Voice: Mum's recordings
The voice is Mum's recordings, not text-to-speech. There is no stock Blackpool or Lancashire accent in Samsung, Google, or Apple text-to-speech, so family recordings are the voice.

The 10 source clips live in audio/, at the same level as the HTML file. See Files below.

audio/dad.mp3 — says Dad
audio/mum.mp3 — says Mum
audio/robert.mp3 — says Robert
audio/chris.mp3 — says Chris
audio/yeah-daddy.mp3 — says Yeah Daddy
audio/yeah-mummy.mp3 — says Yeah Mummy
audio/yeah-bob.mp3 — says Yeah Bob
audio/yeah-christopher.mp3 — says Yeah Christopher
audio/whoo-whoo.mp3 — says Whoo Whoo!
audio/well-done.mp3 — says Well done
Card taps play clips 1-4. Matches play clips 5-8. The win plays the Web Audio train whistle, then clip 9, then clip 10.

The audio files are encoded directly in the HTML. There is a Python tool embed_audio.py which did the required encoding of the HTML. At play time the game does not need the audio/ folder. The audio/ folder is the source for rebuilding the HTML if a clip changes.

Text-to-speech is kept only as a fallback, so if a clip ever fails to load the game is never silent. The Grown-ups panel still has a Voice list, Test voice, Reload voices, and a debug line for that fallback. Test voice plays the Chris clip.

If you replace a clip, keep the same file name and the same folder, then re-run embed_audio.py and commit the updated HTML. Changing the file in audio/ on its own does not change the embedded copy in the HTML.

Show Yeah message
Show Yeah message: on / off

This only turns the written Yeah pop-up on or off.

On: on a match you see and hear Yeah Daddy, Yeah Mummy, Yeah Bob, or Yeah Christopher.
Off: on a match you only hear it, no written pop-up.
The spoken Yeah is always spoken, in both settings. The setting is saved.

Fullscreen / Kiosk
Fullscreen button is in the header. Exit Fullscreen is in Grown-ups only.

Tap it to hide the browser bar and OS buttons. To exit, come back to Grown-ups and tap Exit Fullscreen here. Swipe down from the top also works on Android.

Exit is in Grown-ups only on purpose, so the player cannot exit kiosk by tapping a visible Exit button during play.

Fullscreen has been tested working on the Samsung Galaxy Tab A11, the Samsung Galaxy S24 and the MacBook.

How to run it on each device
Samsung Galaxy Tab A11
This is the main device for the game.

Proper install, with steam train icon:

Put the HTML file, manifest.json, and the icon PNGs in the git repo, push it, turn on GitHub Pages in Settings, Pages, Source: Deploy from a branch, Branch: main, Folder: / (root).
Open https://magicalbob.github.io/cGames/Pairs-Family.html on the A11. Case matters: cGames and Pairs-Family.html.
In Chrome, tap the 3 dots, Add to Home screen, Install. Name it Pairs. The preview should show the red steam train.
Open it from the Home screen icon. It will open with no browser chrome every time.
Important: opening a downloaded file from the file manager gives a content:// address, for example content://media/external/file/436. Chrome will always show tabs and the address bar for a content:// file, and Add to Home screen from a file gives a generic HTML icon. The embedded audio does play from a file copy, because the sound is inside the HTML, but the steam train icon and no-chrome launch need the https:// GitHub Pages address above.

Quick kiosk from a file copy:

Copy just Pairs-Family.html to the tablet. The audio is embedded, so the audio/ folder is not needed at play time.
Close all other Chrome tabs, open the game once, so you have 1 tab only.
Tap the yellow Fullscreen button at the top. Tabs, address bar, and Android buttons disappear. The button itself disappears too.
Optional: Pin the app. Open the game, tap the square Recents button, tap the game icon at the top of its card, tap Pin this app. To unpin, hold Back + Recents together, then enter your PIN if asked. Turn on Pin windows first in Settings, Biometrics and security, Other security settings, Pin windows, Ask for PIN before unpinning.
Alternative if you do not want GitHub Pages: install Fully Kiosk Browser from the Play Store, set its Start URL to your file or the GitHub Pages address, turn on Kiosk Mode.
Use the tablet in landscape, wide side left to right, for 4 cards across and 2 down. That is much easier to tap than portrait.

Tip: put the tablet in its heavy-duty case and rest it on a table for play, as for the old workstation game.

To make the home screen icon bigger, long-press the home screen, Home screen settings, Home screen grid, choose fewer columns and rows, for example 4x5. Settings, Display, Screen zoom, one step larger, also makes icons bigger.

Samsung Galaxy S24
Copy Pairs-Family.html to the phone, or open the GitHub Pages address above. Open it in Chrome.

Fullscreen has been tested working on the S24. Exit Fullscreen is in Grown-ups only.

To open Grown-ups, hold the Grown-ups button for 0.8 seconds, or tap it 3 times quickly. The triple tap is the backup because a long press on Samsung phones often opens the browser menu instead.

Play in portrait. The cards resize to fit the phone screen.

The S24 is best for quick testing and for showing someone else how the game works. The A11 is better for regular play because the cards are larger.

iPad (7th generation)
Open the GitHub Pages address above in Safari or Chrome, or copy Pairs-Family.html to the iPad.

Tap a card to play. The embedded Mum voice should play after the first tap.

MacBook
Copy Pairs-Family.html to the MacBook. Double-click it, or drag it onto Safari or Chrome. Or open the browser, press Command and O, then choose Pairs-Family.html.

Fullscreen has been tested working on the MacBook. Exit Fullscreen is in Grown-ups only.

Play with a mouse or trackpad. Click is the same as tap.

The MacBook is best for checking the game, changing settings, or showing it on a larger screen.

Accessibility notes
Large tap targets. Cards fill the screen.
High contrast. Dark blue background in dark mode, light blue in light mode, white card faces.
No small text to read to play.
No scrolling. The board fits the visible window.
No pinch zoom needed.
No ads, no pop-ups, no login.
Safe area padding is used, so the game is not hidden behind a notch or navigation bar.
The hold or triple-tap Grown-ups button stops the settings panel opening by accident.
The game speaks the name on each tap, which helps link the picture to the spoken word.
The spoken Yeah cheer is always spoken, even when the written pop-up is turned off.
Speech / audio is queued, so on the last pair the Yeah cheer is spoken first, then the Whoo Whoo whistle, then Whoo Whoo!, then Well done. One phrase does not cancel the one before it.
No reaction on a mismatch, by design. No beep, no speech, no pop-up.
Fullscreen hides browser chrome. Exit is only in Grown-ups, so the player cannot leave kiosk by accident.
After a win, the game starts a new game automatically about 5 seconds after the win screen. Play again / New Game can be tapped sooner.
Sound and speech
Sound is made with the Web Audio API. Speech is Mum's recordings, embedded in the HTML as MP3 data, played with the browser audio player, with a queue so phrases play in order. Text-to-speech is only a fallback if a clip fails.

If no sound plays, check these in order:

Sound is on in the Grown-ups panel.
The device volume is up and not muted.
The browser is allowed to play sound. On some browsers, tap once on the page first, then tap a card.
You are running the current embedded-audio Pairs-Family.html, not an old ExternalAudio copy.
In Grown-ups, check the version number, then the debug line. Tap Reload voices, then Test voice.
If you only hear a beep on a match, a clip has not loaded. Check you have the current HTML file, and that embed_audio.py was re-run after the last clip change.
Tests and GitHub Actions
There are automated tests in tests/, run with npm. They are for development only: the game itself is still the single Pairs-Family.html file, with no library files to download to play it.

Run them locally before pushing:

npm install
npm test
GitHub Actions runs the same tests on push and on pull requests, using the workflow in .github/workflows/. In Actions it uses npm ci rather than npm install, so it installs exactly what package-lock.json specifies. The workflow checks the code out with actions/checkout@v4, sets Node up with actions/setup-node@v4, then runs npm ci and npm test.

Work on a branch, push it, and merge into main once Actions is green. That is how the tests themselves were added: pipecleaned locally with npm install and npm test, pushed on a tests branch, then merged into main with green Actions.

Note: a green Actions run may still show 1 warning annotation from the checkout step, about Git using master as the initial branch name in the empty repository it creates on the runner. That is GitHub's runner, not this repo, whose default branch is main. It can be ignored.

Files
cGames/
  Pairs-Family.html
  Stats-Partner.html
  stats-worker/
    src/index.mjs
    migrations/0001_init.sql
  manifest.json
  icon-192.png
  icon-512.png
  apple-touch-icon.png
  audio/
    dad.mp3
    mum.mp3
    robert.mp3
    chris.mp3
    yeah-daddy.mp3
    yeah-mummy.mp3
    yeah-bob.mp3
    yeah-christopher.mp3
    whoo-whoo.mp3
    well-done.mp3
  embed_audio.py
  tests/
  .github/workflows/
  package.json
  package-lock.json
  .gitignore
  Chris.jpg
  Daddy.jpg
  Mummy.jpg
  Robert.jpeg
  README.md
  LICENSE
Pairs-Family.html: the whole game, one file, currently v1.1.0. Auto-restart about 5 seconds after a win, Play again / New Game also works. The family photos are embedded in the HTML file as JPEG data. Mum's voice clips are embedded as MP3 data. The pictures are not emoji characters. The card backs are a cartoon steam train drawn in the file.
manifest.json, icon-192.png, icon-512.png, apple-touch-icon.png: steam train launch icon for Add to Home screen from GitHub Pages. File names are lower-case. Chrome needs these next to the HTML on the https site to show the custom icon.
audio/: the 10 Mum voice source clips listed above, in a folder called audio, at the same level as the HTML file. Source for embed_audio.py. Not needed at play time, because the clips are embedded in the HTML. Do not rename them with capitals or spaces.
embed_audio.py: Python tool that encodes the audio/*.mp3 files into Pairs-Family.html. Re-run it after changing a clip.
tests/: automated tests, run with npm test. Development only, not needed to play the game.
.github/workflows/: GitHub Actions workflow that runs npm ci and npm test on push and on pull requests.
package.json, package-lock.json: npm test setup. Commit both together; Actions uses npm ci, which fails if they are out of step.
Chris.jpg, Daddy.jpg, Mummy.jpg, Robert.jpeg: source photos used for the embedded pictures. The embedded versions in the HTML are the ones the game actually uses.
There are no separate library files to download to play the game.

Suggested collection layout as more games are added: cGames/ — README.md, LICENSE, pairs/, Pairs-Family.html, audio/, songs/ Planned, requests/ Planned, vocalisations/ Planned, gaze/ Planned

Each new game should be its own folder with its own HTML file, copying the header, Grown-ups, voice, fullscreen, and kiosk code from Pairs.

Changing the game
Keep changes small, and test one change at a time on the A11. Test on the S24 first for quick checks. Run npm test locally, push on a branch, and merge into main once GitHub Actions is green.

To change the version number, edit the VERSION value near the top of the script in Pairs-Family.html, for example var VERSION="v1.0.0";, and the matching static Pairs v1.0.0 text in the Grown-ups markup, so the two stay in step. The version is displayed at the top of the Grown-ups panel. It is kept in the HTML, not in manifest.json, so a copied file still reports its own version.

To change the photos, replace the img data in the ITEMS list near the top of the script. Each item has an image, a spoken word w, and a label, for example Dad. Keep the square crop, 420 by 420, JPEG quality about 72, so the file stays small. Crop out black bars first if the photo has them.

To change the Yeah words, edit the YEAH map, for example "Robert":"Yeah Bob". The card label and the cheer can be different, as with Robert and Bob, and Chris and Christopher. If you change a Yeah cheer, replace the matching clip in audio/ too, keeping the same file name, then re-run embed_audio.py.

To change a voice clip, replace the file in audio/ with a new recording using the same file name, then re-run embed_audio.py and commit the updated HTML. Do not change the file name in the code unless you change it in both places.

To change the flip-back time, edit the 3000 value in the mismatch timer. The value is in milliseconds. 3000 is 3 seconds.

To change the match sound, edit the beep frequencies. To change the win whistle, edit the whooWhoo function. To change the win delay so the Yeah cheer finishes first, edit the 2200 value in the win timer.

To change how long the win screen shows before a new game starts automatically, edit the 5000 value in the winTimer auto-restart timer on the win line.

To change whether the written Yeah pop-up shows, use the Show Yeah message toggle in Grown-ups. It is saved in local storage as pairs_show_yeah_text.

Known limits
Progress is not saved. Closing the browser starts a new game.
Sound and Show Yeah message are saved in local storage where the browser allows it. If the browser clears site data, they reset to Sound on, Show Yeah message on.
The game needs a browser that supports Web Audio and audio playback. Modern Chrome, Safari, and Samsung Internet all do.
Opening from a content:// file address always shows browser chrome until you tap Fullscreen, and gives a generic HTML icon. Use the GitHub Pages https:// address plus Add to Home screen for a steam train icon and a true no-chrome start. Embedded audio does play from a file copy.
No stock text-to-speech voice has a Blackpool accent. That is why the game uses Mum's recordings.
If the audio/ folder is missing, moved, or renamed, the embedded game still plays, but you cannot rebuild it with embed_audio.py until the source clips are restored with the exact names above.
Ideas for next versions
These are not in this file yet, and can be added one at a time as new games in the cGames collection:

A song completion game: play a line, leave the last word blank, tap the missing word.
A request board: four large photo buttons that speak car, star, music, and game.
A vocalisation log: record a sound, label what it meant in context, and test if the same sound is used for the same meaning.
An eye gaze preference test: show two pictures and log which one is looked at longest.
An Auto-restart on/off toggle. Paused for now, minimum viable product first.
Unit tests and a version number in Grown-ups are done: see Tests and GitHub Actions above, and the version at the top of the Grown-ups panel.

License
This project is licensed under the GNU General Public License v3.0.

This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 3 of the License, or, at your option, any later version.

This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details.

You should have received a copy of the GNU General Public License along with this program. If not, see https://www.gnu.org/licenses/gpl-3.0.html

Share freely with the player, family, carers, and therapists, under the same GNU GPL v3.0 terms. If you share a modified version, share your source changes under the same license.
