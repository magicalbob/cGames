cGames
Games for my son with learning difficulties, for playing on his tablet.

The first one is Pairs. A calm, touch-first matching game for one player. Other features and facilities can be added over time.

Pairs
It works on a Samsung Galaxy Tab A11 tablet, a Samsung Galaxy S24 phone, and a MacBook. The A11 is the main device.

Current production file: Pairs-Family.html

Experimental variant: Pairs-Family-Auto.html — same game, but it starts a new game automatically after the win screen. Saved separately for testing later. It is not the main game.

What it is
Pairs shows a board of face-down cards. Each card has a steam train on the back. Chris likes trains, steam trains that go whoo whoo, so the train back and the train sound are part of the game, not decoration.

Tap a card to turn it over. Tap a second card.

If the two cards match, they stay face up.

If they do not match, they turn back over after 3 seconds.

Find all the pairs to finish the game.

The game does not start a new game by itself in the main version. That is deliberate, so Christopher's ability with the New Game button can be tested. The auto-restart version is kept as a separate file, Pairs-Family-Auto.html, for testing later.

The game uses four pairs of Christopher and his immediate family:

Dad
Mum
Robert
Christopher
Each person appears twice, so always 8 cards in total. There is no 4-card variant any more. The 4-card variant was removed. The game is about matching family members, so it always uses the full family.

In portrait this is two columns and four rows. In landscape this is four columns and two rows.

Tapping a card says the family member's name, so the game links the picture, the tap, and the spoken name. Finding a match displays "Yeah" followed by the family member name. Finishing the game links to the steam train again with a Whoo Whoo!

No reaction is given to an unsuccessful match as we don't want to reward that. On a mismatch there is no beep, no speech, and no pop-up. The two cards just turn back over after 3 seconds.

When two cards match, the game says Yeah followed by the family member's cheer name:

Dad: Yeah Daddy
Mum: Yeah Mummy
Robert: Yeah Bob
Christopher: Yeah Christopher
The card label and the cheer name can be different, as with Robert and Bob, and Christopher and Chris. The card tap still says Robert and Christopher. The card label is Robert, the cheer is Yeah Bob. The card label is Christopher, the cheer is Yeah Christopher.

Photos in this version are initial versions. Better pics will be swapped in before Christmas. The Daddy photo in the current file is the replacement JPEG supplied later, cropped to remove the black bars and centred on his face.

How to play
Open Pairs-Family.html in a web browser.

Tap a card. It flips and says the name.

Tap a second card.

If they match, you hear Yeah Daddy, Yeah Mummy, Yeah Bob, or Yeah Christopher. If Show Yeah message is on, you also see the words in a big pop-up.

If they do not match, there is no reaction. The two cards just turn back over after 3 seconds.

Keep going until all pairs are found.

Tap Play again / New Game for a new shuffled game.

There is no timer, no score, and no fail message. The player can take as long as needed.

Once all matches are made the message "Whoo Whoo! Well done!" will be displayed. The Yeah cheer for the last pair is spoken first, then the Whoo Whoo steam train whistle, then Whoo Whoo!, then Well done.

After that, the game waits. Press New Game, or Play again on the win screen, to restart. It does not restart by itself in the main version, so Christopher's ability with the New Game button can be tested.

In Pairs-Family-Auto.html only, the game starts a new game automatically about 5 seconds after the win screen.

Controls
The header has three buttons:

Fullscreen: makes the game cover the whole screen. Exit fullscreen is in the Grown-ups section. Fullscreen works on the A11. It does not work on Mac or S24.
New game: shuffles the cards and starts again. This is the button being tested with Christopher after a win.
Grown-ups: labelled Grown-ups with a gear. Opens the Grown-ups panel. Hold it for about 0.8 seconds, or tap it 3 times quickly. The triple tap is the backup for Samsung phones where a long press opens the browser menu instead. While you hold it, the button turns yellow so you can see it working. This stops it being opened by accident during play.
Grown-ups panel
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

The 10 clips live in audio/, at the same level as the HTML files. See Files below.

audio/dad.m4a — says Dad
audio/mum.m4a — says Mum
audio/robert.m4a — says Robert
audio/chris.m4a — says Chris
audio/yeah-daddy.m4a — says Yeah Daddy
audio/yeah-mummy.m4a — says Yeah Mummy
audio/yeah-bob.m4a — says Yeah Bob
audio/yeah-christopher.m4a — says Yeah Christopher
audio/whoo-whoo.m4a — says Whoo Whoo!
audio/well-done.m4a — says Well done
Card taps play clips 1–4. Matches play clips 5–8. The win plays the Web Audio train whistle, then clip 9, then clip 10.

Text-to-speech is kept only as a fallback, so if a clip ever fails to load the game is never silent. The Grown-ups panel still has a Voice list, Test voice, Reload voices, and a debug line for that fallback. Test voice plays the Chris clip.

If you replace a clip, keep the same file name and the same folder. The game looks for that exact name.

To get a true UK fallback voice, if it is ever needed:

A11 and S24: Settings, General management, Text to speech, tap the gear next to Google or Samsung Text to Speech, Install voice data, English, United Kingdom, download a voice, then set Language to English, United Kingdom. Reopen the game, Grown-ups, Reload voices, then Test voice.
MacBook: System Settings, Accessibility, Spoken Content, System voice, choose and download an English UK voice, then reopen the game and pick it.
Show Yeah message
Show Yeah message: on / off

This only turns the written Yeah pop-up on or off.

On: on a match you see and hear Yeah Daddy, Yeah Mummy, Yeah Bob, or Yeah Christopher.
Off: on a match you only hear it, no written pop-up.
The spoken Yeah is always spoken, in both settings. The setting is saved.

Fullscreen / Kiosk
Fullscreen button is in the header. Exit Fullscreen is in Grown-ups only.

On the A11, tap it to hide the browser bar and Android buttons. To exit, come back to Grown-ups and tap Exit Fullscreen here. Swipe down from the top also works.

Exit is in Grown-ups only on purpose, so the player cannot exit kiosk by tapping a visible Exit button during play.

Does not work on Mac or S24. Do not rely on Fullscreen on those devices. Use them for testing and checking only, not for kiosk play.

Number of cards
Always 8 cards. Four pairs, the full family game. In portrait this is two columns and four rows. In landscape this is four columns and two rows.

The 4-card variant was removed. There is no 4 / 8 cards setting in Grown-ups any more.

How to run it on each device
Samsung Galaxy Tab A11
This is the main device for the game.

Important: opening the file from the file manager gives a content:// address, for example content://media/external/file/436. Chrome will always show tabs and the address bar for a content:// file. Add to Home screen does not turn a content:// file into a proper app. You need either the Fullscreen button plus Pin, or an https:// address, see below.

Quick kiosk, works today:

Copy Pairs-Family.html and the audio/ folder to the tablet, for example with a USB cable, a file sharing app, or by saving it from email or messages. The audio/ folder must stay next to the HTML file, or the voice will not play.
Close all other Chrome tabs, open the game once, so you have 1 tab only.
Tap the yellow Fullscreen button at the top. Tabs, address bar, and Android buttons disappear. The button itself disappears too.
Optional, recommended for Christmas Day: Pin the app. Open the game, tap the square Recents button, tap the game icon at the top of its card, tap Pin this app. To unpin, hold Back + Recents together, then enter your PIN if asked. Turn on Pin windows first in Settings, Biometrics and security, Other security settings, Pin windows, Ask for PIN before unpinning.
Proper kiosk, before Christmas:

Put the HTML file and the audio/ folder in the git repo, push it, turn on GitHub Pages in Settings, Pages.
Open the https:// address it gives you on the A11.
In Chrome, tap the 3 dots, Add to Home screen, Add.
Open it from the Home screen icon. It will open with no browser chrome every time.
Alternative if you do not want GitHub Pages: install Fully Kiosk Browser from the Play Store, set its Start URL to your file, turn on Kiosk Mode.

Use the tablet in landscape, wide side left to right, for 4 cards across and 2 down. That is much easier to tap than portrait.

Tip: put the tablet in its heavy-duty case and rest it on a table for play, as for the old workstation game.

Samsung Galaxy S24
Copy Pairs-Family.html and the audio/ folder to the phone.

Open it in Chrome.

Do not rely on Fullscreen on the S24. It does not work on Mac or S24. Use the S24 with the normal browser chrome showing.

To open Grown-ups, hold the Grown-ups button for 0.8 seconds, or tap it 3 times quickly. The triple tap is the backup because a long press on Samsung phones often opens the browser menu instead.

Play in portrait. The cards resize to fit the phone screen.

The S24 is best for quick testing and for showing someone else how the game works. The A11 is better for regular play because the cards are larger.

MacBook
Copy Pairs-Family.html and the audio/ folder to the MacBook.

Double-click it, or drag it onto Safari or Chrome.

Or open the browser, press Command and O, then choose Pairs-Family.html.

Do not rely on Fullscreen on the MacBook. It does not work on Mac or S24.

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
Fullscreen hides browser chrome on the A11. Exit is only in Grown-ups, so the player cannot leave kiosk by accident. Fullscreen does not work on Mac or S24.
After a win, the game waits for the New Game button, so Christopher's ability with that button can be tested. It does not restart by itself in the main version.
Sound and speech
Sound is made with the Web Audio API. Speech is Mum's recordings in audio/, played with the browser audio player, with a queue so phrases play in order. Text-to-speech is only a fallback if a clip fails.

If no sound plays, check these in order:

Sound is on in the Grown-ups panel.
The device volume is up and not muted.
The browser is allowed to play sound. On some browsers, tap once on the page first, then tap a card.
The audio/ folder is next to the HTML file, with the 10 file names exactly as listed above, including lower case and dashes.
In Grown-ups, check the debug line. Tap Reload voices, then Test voice.
If you only hear a beep on a match, a clip has not loaded. Check the audio/ folder and file names first.

Files
cGames/
  Pairs-Family.html
  Pairs-Family-Auto.html
  audio/
    dad.m4a
    mum.m4a
    robert.m4a
    chris.m4a
    yeah-daddy.m4a
    yeah-mummy.m4a
    yeah-bob.m4a
    yeah-christopher.m4a
    whoo-whoo.m4a
    well-done.m4a
  README.md
  LICENSE
  pairs.html
Pairs-Family.html: the whole main game. Manual restart with New Game button. The family photos are embedded in the HTML file as JPEG data. The pictures are not emoji characters. The card backs are a cartoon steam train drawn in the file.
Pairs-Family-Auto.html: experimental variant, same game, but it starts a new game automatically about 5 seconds after the win screen. Saved separately for testing later. Not the main game.
audio/: the 10 Mum voice clips listed above. Must stay at the same level as the HTML files, in a folder called audio. Do not put them in the repo root, and do not rename them with capitals or spaces, or the game will not find them.
pairs.html: older Pairs file, kept for reference. Not the production game.
Chris.jpg, Daddy.jpg, Mummy.jpg, Robert.jpeg: source photos used for the embedded pictures. The embedded versions in the HTML are the ones the game actually uses.
There are no separate library files to download. The family photos are embedded in the HTML files as JPEG data.

Suggested collection layout as more games are added: cGames/ — README.md, LICENSE, pairs/, Pairs-Family.html, Pairs-Family-Auto.html, audio/, songs/ Planned, requests/ Planned, vocalisations/ Planned, gaze/ Planned

Each new game should be its own folder with its own HTML file, copying the header, Grown-ups, voice, fullscreen, and kiosk code from Pairs.

Changing the game
Keep changes small, and test one change at a time on the A11. Test on the S24 first for quick checks.

To change the photos, replace the img data in the ITEMS list near the top of the script. Each item has an image, a spoken word w, and a label, for example Dad. Keep the square crop, 420 by 420, JPEG quality about 72, so the file stays small. Crop out black bars first if the photo has them.

To change the Yeah words, edit the YEAH map, for example "Robert":"Yeah Bob". The card label and the cheer can be different, as with Robert and Bob, and Christopher and Chris. If you change a Yeah cheer, replace the matching clip in audio/ too, keeping the same file name.

To change a voice clip, replace the file in audio/ with a new recording using the same file name. Do not change the file name in the code unless you change it in both places.

To change the flip-back time, edit the 3000 value in the mismatch timer. The value is in milliseconds. 3000 is 3 seconds.

To change the match sound, edit the beep frequencies. To change the win whistle, edit the whooWhoo function. To change the win delay so the Yeah cheer finishes first, edit the 2200 value in the win timer.

In the Auto variant only, to change how long the win screen shows before a new game starts automatically, edit the 5000 value in the win auto-restart timer. Do not add this to the main game unless the New Game button test is finished.

To change whether the written Yeah pop-up shows, use the Show Yeah message toggle in Grown-ups. It is saved in local storage as pairs_show_yeah_text.

Known limits
Progress is not saved. Closing the browser starts a new game.
Sound and Show Yeah message are saved in local storage where the browser allows it. If the browser clears site data, they reset to Sound on, Show Yeah message on.
The game needs a browser that supports Web Audio and audio playback. Modern Chrome, Safari, and Samsung Internet all do.
Opening from a content:// file address always shows browser chrome until you tap Fullscreen. Use the GitHub Pages https:// address plus Add to Home screen for a true no-chrome start.
Fullscreen does not work on Mac or S24.
No stock text-to-speech voice has a Blackpool accent. That is why the game uses Mum's recordings.
If the audio/ folder is missing, moved, or renamed, the voice will fall back to text-to-speech or be silent for that phrase. Keep audio/ next to the HTML files.
Ideas for next versions
These are not in this file yet, and can be added one at a time as new games in the cGames collection:

A song completion game: play a line, leave the last word blank, tap the missing word.
A request board: four large photo buttons that speak car, star, music, and game.
A vocalisation log: record a sound, label what it meant in context, and test if the same sound is used for the same meaning.
An eye gaze preference test: show two pictures and log which one is looked at longest.
License
This project is licensed under the GNU General Public License v3.0.

This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 3 of the License, or, at your option, any later version.

This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details.

You should have received a copy of the GNU General Public License along with this program. If not, see https://www.gnu.org/licenses/gpl-3.0.html

Share freely with the player, family, carers, and therapists, under the same GNU GPL v3.0 terms. If you share a modified version, share your source changes under the same license.
