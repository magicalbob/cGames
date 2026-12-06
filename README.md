cGames
Games for my son with learning difficulties, for playing on his tablet.

The first one is Pairs. A calm, touch first matching game for one player. Other features and facilities can be added over time.

Pairs
It is a single HTML file. No install, no account, no internet needed after the file is saved. It works the same on a Samsung Galaxy S24 phone, a MacBook, and a Samsung Galaxy Tab A11 tablet.

Current production file: Pairs-Family.html

Experimental variant: Pairs-Family-Auto.html - same game, but it starts a new game automatically after the win screen. Saved separately for testing later. It is not the main game.

What it is
Pairs shows a board of face down cards. Each card has a steam train on the back. Chris likes trains, steam trains that go whoo whoo, so the train back and the train sound are part of the game, not decoration.

Tap a card to turn it over. Tap a second card.

If the two cards match, they stay face up.
If they do not match, they turn back over after 3 seconds.

Find all the pairs to finish the game. On completion, after success is congratulated, the New Game button can be pressed to restart.

The game does not start a new game by itself in the main version. That is deliberate, so Christopher's ability with the New Game button can be tested. The auto-restart version is kept as a separate file, Pairs-Family-Auto.html, for testing later.

The game uses four pairs of Christopher and his immediate family:

Dad
Mum
Robert
Christopher
Each person appears twice, so 8 cards in the full game. In the 4 card game, only Dad and Mum are used.

Tapping a card says the family member's name, so the game links the picture, the tap, and the spoken name. Finding a match displays "Yeah" followed by the family member name. Finishing the game links to the steam train again with a Whoo! Whoo!

No reaction is given to an unsuccessful match as we don't want to reward that. On a mismatch there is no beep, no speech, and no pop-up. The two cards just turn back over after 3 seconds.

When two cards match, the game says Yeah followed by the family member's cheer name:

Dad: Yeah Daddy
Mum: Yeah Mummy
Robert: Yeah Bob
Christopher: Yeah Christopher
The card label and the cheer name can be different, as with Robert and Bob, and Christopher and Chris. The card still says Robert and Christopher.

Photos in this version are initial versions. Better pics will be swapped in before Christmas. The Daddy photo in the current file is the replacement JPEG supplied later, cropped to remove the black bars and centred on his face.

How to play
Open Pairs-Family.html in a web browser.
Tap a card. It flips and says the name.
Tap a second card.
If they match, you hear a beep plus Yeah Daddy, Yeah Mummy, Yeah Bob, or Yeah Christopher. If Show Yeah message is on, you also see the words in a big pop-up.
If they do not match, there is no reaction. The two cards just turn back over after 3 seconds.
Keep going until all pairs are found.
Tap Play again for a new shuffled game.
There is no timer, no score, and no fail message. The player can take as long as needed.

Once all matches are made the message "Whoo Whoo! Well done!" will be displayed and spoken. The Yeah cheer for the last pair is spoken first, then the Whoo Whoo steam train whistle, then Whoo Whoo! Well done!

After that, the game waits. Press New Game, or Play again on the win screen, to restart. It does not restart by itself in the main version, so Christopher's ability with the New Game button can be tested.

Controls
The header has three buttons:

Fullscreen: makes the game cover the whole screen. Works on the Samsung Galaxy Tab A11. Does not work on Mac or S24. On those devices, tapping it does nothing useful, so do not rely on it there. Exit is in Grown ups only, on the A11.
New game: shuffles the cards and starts again. This is the button being tested with Christopher after a win.
Grown-ups button: labelled Grown-ups with a gear. Opens the Grown ups panel. Hold it for about 0.8 seconds, or tap it 3 times quickly. The triple tap is the backup for Samsung phones where a long press opens the browser menu instead. While you hold it, the button turns yellow so you can see it working. This stops it being opened by accident during play.
Grown ups panel
Tap Back to game to return. Returning starts a new game, so the new settings apply at once.

Sound
Sound: on / off

When sound is on, the game plays sounds and speech. When sound is off, there is no sound and no speech.

Sounds are:

Short two note beep on a match
Spoken Yeah Daddy, Yeah Mummy, Yeah Bob, Yeah Christopher on every match
Whoo Whoo steam train whistle on a win, made with Web Audio, plus spoken Whoo Whoo! Well done!
Spoken name on each card tap
No sound at all on a mismatch, by design
Voice: English UK
Voice list, Test voice, Reload voices, and a debug line

The game asks for an English UK voice first, not the device default which is often US English. It prefers natural UK voices such as Google UK English, Samsung English, Daniel, Serena, Moira, Sonia, Ryan, Hazel, Oliver, or Amelia, if they are installed.

It polls for voices because Chrome on Android often loads voices late. It re-picks right before every word. It remembers your choice.

If no en-GB voice is installed, it falls back to the best English voice it can find, so the game is never silent and never just a beep. The debug line in Grown ups tells you what it found.

To get a true UK voice:

A11 and S24: Settings, General management, Text to speech, tap the gear next to Google or Samsung Text to Speech, Install voice data, English, United Kingdom, download a voice, then set Language to English, United Kingdom. Reopen the game, Grown ups, Reload voices, then Test voice: say Chris.
MacBook: System Settings, Accessibility, Spoken Content, System voice, choose and download an English UK voice, then reopen the game and pick it.
There is no stock Blackpool or Lancashire accent in Samsung, Google, or Apple text to speech. English UK is the closest stock voice. For a true Blackpool voice, record family members saying the names and the Yeah cheers.

Show Yeah message
Show Yeah message: on / off

This only turns the written Yeah pop-up on or off.

On: on a match you see and hear Yeah Daddy, Yeah Mummy, Yeah Bob, or Yeah Christopher.
Off: on a match you only hear it, no written pop-up.
The spoken Yeah is always spoken, in both settings. The setting is saved.

Fullscreen / Kiosk
Fullscreen / Kiosk: off, or Exit Fullscreen - in Grown-ups only, A11 only

On the A11, tap it to hide the browser bar and Android buttons. To exit, come back to Grown ups and tap Exit Fullscreen here. Swipe down from the top also works.

Exit is in Grown ups only on purpose, so the player cannot exit kiosk by tapping a visible Exit button during play.

Does not work on Mac or S24. Do not rely on Fullscreen on those devices. Use them for testing and checking only, not for kiosk play.

Number of cards
4 cards: two pairs, Dad and Mum only, for an easier game. In portrait this is two rows. In landscape this is one row of four cards.

8 cards: four pairs, the full family game. In portrait this is two columns and four rows. In landscape this is four columns and two rows.

Start on 4 cards if the player is new to the game or returning after a break. Move to 8 cards when tapping is confident.

How to run it on each device
Samsung Galaxy Tab A11
This is the main device for the game.

Important: opening the file from the file manager gives a content:// address, for example content://media/external/file/436. Chrome will always show tabs and the address bar for a content:// file. Add to Home screen does not turn a content:// file into a proper app. You need either the Fullscreen button plus Pin, or an https:// address, see below.

Quick kiosk, works today:

Copy Pairs-Family.html to the tablet, for example with a USB cable, a file sharing app, or by saving it from email or messages.
Close all other Chrome tabs, open the game once, so you have 1 tab only.
Tap the yellow Fullscreen button at the top. Tabs, address bar, and Android buttons disappear. The button itself disappears too.
Optional, recommended for Christmas Day: Pin the app. Open the game, tap the square Recents button, tap the game icon at the top of its card, tap Pin this app. To unpin, hold Back + Recents together, then enter your PIN if asked. Turn on Pin windows first in Settings, Biometrics and security, Other security settings, Pin windows, Ask for PIN before unpinning.
Proper kiosk, before Christmas:

Put the HTML file in the git repo, push it, turn on GitHub Pages in Settings, Pages.
Open the https:// address it gives you on the A11.
In Chrome, tap the 3 dots, Add to Home screen, Add.
Open it from the Home screen icon. It will open with no browser chrome every time.
Alternative if you do not want GitHub Pages: install Fully Kiosk Browser from the Play Store, set its Start URL to your file, turn on Kiosk Mode.
Use the tablet in landscape, wide side left to right, for 4 cards across and 2 down. That is much easier to tap than portrait.

Tip: put the tablet in its heavy duty case and rest it on a table for play, as for the old workstation game.

Samsung Galaxy S24
Copy Pairs-Family.html to the phone.
Open it in Chrome.
Do not rely on Fullscreen on the S24. It does not work on Mac or S24. Use the S24 with the normal browser chrome showing.
To open Grown ups, hold the Grown-ups button for 0.8 seconds, or tap it 3 times quickly. The triple tap is the backup because a long press on Samsung phones often opens the browser menu instead.
Check the voice debug line in Grown ups. If it says 0 are en-GB, install UK voice data as above, then Reload voices.
Play in portrait. The cards resize to fit the phone screen.
The S24 is best for quick testing and for showing someone else how the game works. The A11 is better for regular play because the cards are larger.

MacBook
Copy Pairs-Family.html to the MacBook.
Double click it, or drag it onto Safari or Chrome.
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
No ads, no pop ups, no login.
Safe area padding is used, so the game is not hidden behind a notch or navigation bar.
The hold or triple tap Grown ups button stops the settings panel opening by accident.
The game speaks the name on each tap, which helps link the picture to the spoken word.
The spoken Yeah cheer is always spoken, even when the written pop-up is turned off.
Speech is queued, so on the last pair the Yeah cheer is spoken first, then the Whoo Whoo whistle, then Whoo Whoo! Well done! One speech does not cancel the one before it.
No reaction on a mismatch, by design. No beep, no speech, no pop-up.
Fullscreen hides browser chrome on the A11. Exit is only in Grown ups, so the player cannot leave kiosk by accident. Fullscreen does not work on Mac or S24.
After a win, the game waits for the New Game button, so Christopher's ability with that button can be tested. It does not restart by itself in the main version.
Sound and speech
Sound is made with the Web Audio API. Speech uses the device text to speech voice, with a queue so phrases play in order.

If no sound plays, check these in order:

Sound is on in the Grown ups panel.
The device volume is up and not muted.
The browser is allowed to play sound. On some browsers, tap once on the page first, then tap a card.
In Grown ups, check the debug line. If it says 0 are en-GB, it is using a fallback English voice. Install UK voice data for a UK voice.
Tap Reload voices, then Test voice: say Chris.
If you only hear a beep on a match, the voice has not loaded yet, or no English voice was found. Wait a second, tap Reload voices, and try again.

Files
Pairs-Family.html: the whole main game. One file, no other files needed. Manual restart with New Game button.
Pairs-Family-Auto.html: experimental variant, same game, but it starts a new game automatically about 5 seconds after the win screen. Saved separately for testing later. Not the main game.
There are no separate image, audio, or library files to download. The family photos are embedded in the HTML files as JPEG data. The pictures are not emoji characters. The card backs are a cartoon steam train drawn in the file.

Suggested collection layout as more games are added:

cGames/
  README.md
  LICENSE
  pairs/
    Pairs-Family.html
    Pairs-Family-Auto.html
  songs/       Planned
  requests/    Planned
  vocalisations/ Planned
  gaze/        Planned
Each new game should be its own folder with its own HTML file, copying the header, Grown ups, voice, fullscreen, and kiosk code from Pairs.

Changing the game
Because it is one HTML file, small changes are easy.

To change the photos, replace the img data in the ITEMS list near the top of the script. Each item has an image, a spoken word w, and a label, for example Dad. Keep the square crop, 420 by 420, JPEG quality about 72, so the file stays small. Crop out black bars first if the photo has them.

To change the Yeah words, edit the YEAH map, for example "Robert":"Yeah Bob". The card label and the cheer can be different, as with Robert and Bob, and Christopher and Chris.

To change the flip back time, edit the 3000 value in the mismatch timer. The value is in milliseconds. 3000 is 3 seconds.

To change the match sound, edit the beep frequencies. To change the win whistle, edit the whooWhoo function. To change the win delay so the Yeah cheer finishes first, edit the 2200 value in the win timer.

In the Auto variant only, to change how long the win screen shows before a new game starts automatically, edit the 5000 value in the win auto-restart timer. Do not add this to the main game unless the New Game button test is finished.

To change whether the written Yeah pop-up shows, use the Show Yeah message toggle in Grown ups. It is saved in local storage as pairs_show_yeah_text. The chosen voice name is saved as pairs_voice_name.

Keep changes small, and test one change at a time on the A11. Test on the S24 first for quick checks.

Known limits
Progress is not saved. Closing the browser starts a new game.
Sound, card count, Show Yeah message, and voice choice are saved in local storage where the browser allows it. If the browser clears site data, they reset to Sound on, 8 cards, Show Yeah message on, and best UK voice.
The game needs a browser that supports Web Audio and speech synthesis. Modern Chrome, Safari, and Samsung Internet all do.
Opening from a content:// file address always shows browser chrome until you tap Fullscreen. Use the GitHub Pages https:// address plus Add to Home screen for a true no chrome start.
Fullscreen does not work on Mac or S24.
No stock text to speech voice has a Blackpool accent. English UK is the closest stock voice.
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

For personal family use. Share freely with the player, family, carers, and therapists, under the same GNU GPL v3.0 terms. If you share a modified version, share your source changes under the same license.
