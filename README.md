# Pairs

A calm, touch first matching game for one player.

It is a single HTML file. No install, no account, no internet needed after the file is saved. It works the same on a Samsung Galaxy S24 phone, a MacBook, and a Samsung Galaxy Tab A11 tablet.

## What it is

Pairs shows a board of face down cards. Each card has a snowflake on the back.

Tap a card to turn it over. Tap a second card.

If the two cards match, they stay face up and turn pale green.
If they do not match, they turn back over after 3 seconds.

Find all the pairs to finish the game. A Well done screen appears, with a Play again button.

The game uses four pairs in the full game:

- Car
- Star
- Snow
- Music

Car and star are included because they are words the player already says. Tapping a card also says its word out loud, so the game links the picture, the tap, and the spoken word.

## How to play

1. Open `pairs.html` in a web browser.
2. Tap a card.
3. Tap a second card.
4. Keep going until all pairs are found.
5. Tap Play again for a new shuffled game.

There is no timer, no score, and no fail message. The player can take as long as needed.

## Controls

The header has two buttons:

- **New game:** shuffles the cards and starts again.
- **Gear icon:** opens the Grown ups panel, but only after a long press of about 1.5 seconds. This stops it being opened by accident during play.

## Grown ups panel

Tap Back to game to return. Returning starts a new game, so the new settings apply at once.

### Sound

**Sound: on / off**

When sound is on, the game plays a short two note sound on a match, a short four note tune on a win, and speaks the word on each card tap and Well done on a win.

When sound is off, there is no sound and no speech.

### Number of cards

**4 cards:** two pairs, for an easier game. In portrait this is two rows. In landscape this is one row of four cards.

**8 cards:** four pairs, the full game. In portrait this is two columns and four rows. In landscape this is four columns and two rows.

Start on 4 cards if the player is new to the game or returning after a break. Move to 8 cards when tapping is confident.

## How to run it on each device

### Samsung Galaxy Tab A11

This is the main device for the game.

1. Copy `pairs.html` to the tablet, for example with a USB cable, a file sharing app, or by saving it from email or messages.
2. Open it in Chrome.
3. For a full screen game, tap the three dot menu in Chrome, then Add to Home screen. This adds a Pairs icon to the home screen.
4. Open Pairs from that icon. It will open in Chrome without the address bar taking up space.
5. Use the tablet in portrait for the tall board, or in landscape for the wide board. Both work.
6. Optional: in Settings, use Pin app if you want to stop swiping out of the game.

Tip: put the tablet in its heavy duty case and rest it on a table for play, as for the old workstation game.

### Samsung Galaxy S24

1. Copy `pairs.html` to the phone.
2. Open it in Chrome or Samsung Internet.
3. Add to Home screen from the browser menu for an app like icon.
4. Play in portrait. The cards resize to fit the phone screen.

The S24 is best for quick testing and for showing someone else how the game works. The A11 is better for regular play because the cards are larger.

### MacBook

1. Copy `pairs.html` to the MacBook.
2. Double click it, or drag it onto Safari or Chrome.
3. Or open the browser, press Command and O, then choose `pairs.html`.
4. Play with a mouse or trackpad. Click is the same as tap.

The MacBook is best for checking the game, changing settings, or showing it on a larger screen.

## Accessibility notes

- Large tap targets. Cards fill the screen.
- High contrast. Dark blue background in dark mode, light blue in light mode, white card faces.
- No small text to read to play.
- No scrolling. The board fits the visible window.
- No pinch zoom needed.
- No ads, no pop ups, no login.
- Safe area padding is used, so the game is not hidden behind a notch or navigation bar.
- The long press gear stops the settings panel opening by accident.
- The game speaks the word on each tap, which helps link the picture to the spoken word.

## Sound and speech

Sound is made with the Web Audio API. Speech uses the device text to speech voice.

If no sound plays, check these in order:

1. Sound is on in the Grown ups panel.
2. The device volume is up and not muted.
3. The browser is allowed to play sound. On some browsers, tap once on the page first, then tap a card.

## Files

- `pairs.html`: the whole game. One file, no other files needed.

There are no images, audio files, or libraries to download. The pictures are emoji characters: snowflake, car, star, snowflake, and music note.

## Changing the game

Because it is one HTML file, small changes are easy.

To change the words spoken, edit the `ITEMS` list near the top of the script. Each item has an emoji and a word, for example car or star.

To change the flip back time, edit the `3000` value in the mismatch timer. The value is in milliseconds. 3000 is 3 seconds.

To change the match sound, edit the `beep` frequencies. To change the win sound, edit the four note list.

Keep changes small, and test one change at a time on the A11.

## Known limits

- Progress is not saved. Closing the browser starts a new game.
- Settings are not saved. Sound and card count reset to Sound on and 8 cards when the file is reopened.
- The game needs a browser that supports Web Audio and speech synthesis. Modern Chrome, Safari, and Samsung Internet all do.

## Ideas for next versions

These are not in this file yet, and can be added one at a time:

- A song completion game: play a line, leave the last word blank, tap the missing word.
- A request board: four large photo buttons that speak car, star, music, and game.
- A vocalisation log: record a sound, label what it meant in context, and test if the same sound is used for the same meaning.
- An eye gaze preference test: show two pictures and log which one is looked at longest.

## License

For personal family use. Share freely with the player, family, carers, and therapists.
