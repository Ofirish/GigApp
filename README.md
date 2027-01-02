# Bass Gig Guide

A bass setlist and concert-pitch gig guide. This repo holds only the app and one original demo song.

## Where the band's songs live
- NOT in this repo as plain text. They are loaded on each device.
- `songs.enc` (optional, safe to commit): the songs encrypted with the band passphrase.

## First-time setup
1. Create a new, empty GitHub repo and add these files. Do NOT add `songs.json`. Never commit it, because deleting it later leaves it in git history.
2. Turn on GitHub Pages (Settings, Pages, deploy from the main branch).
3. Open the guide on the tablet. Tap 🔐, then "Import a file…" and choose your private `songs.json`.
4. Type a long band passphrase (for example four random words), tap "Make encrypted file for the band", and upload the downloaded `songs.enc` to the repo root.

## Band members
Open the guide, tap 🔐, type the passphrase, tap "Unlock from songs.enc". With "Remember" ticked, later changes to `songs.enc` arrive by themselves.

## Updating songs
Change or add songs on any of your devices, tap 🔐, then ⬆ Upload to GitHub. The app reads the `songs.enc` that is online, keeps every song in it that this device doesn't have (and adds those to the device), encrypts the result with the passphrase and commits it as `songs.enc`. Other devices with the passphrase remembered pick it up the next time they open the guide.

One-time setup on each of your devices: open ⚙ GitHub upload setup under the button and save a fine-grained GitHub token made at github.com/settings/personal-access-tokens/new with Repository access "Only select repositories → GigApp" and the Contents permission set to "Read and write" (under Permissions, Add permissions → Contents). The token stays in that browser only (Forget token removes it).

Without a token: "Other ways to share" → Make encrypted file for the band, and replace `songs.enc` in the repo yourself.

## Backing track (YouTube)
In a song's progression tap 🎵 Track, paste a YouTube link, play it and tap "Bar 1 is here" at the song's first bar. Then ▶ Start gives a count-in and starts the video on the downbeat, and the bars follow the video. Needs internet and the https address. Marks, BPM and audio delay are saved per song and travel inside songs.enc.

## How to use
Tap ❓ (top right) or "❓ How to use the guide" in the setlist menu for the in-app guide: every button, the progression player, YouTube sync, fixing bar lines, sharing songs and backups. Shortcut: `?`.

## Updates
After a push, an open guide (browser or installed app) checks the site's version when it comes back on screen and shows a green "New version" bar; tap ⟳ Update now. Versions before v2.7 don't have the bar: close the app fully and open it again while online.

## Fixing bar lines
Tap ✏️ Fix bars on a song. Tap between chords to add or remove a bar line; on TABs pick | Bar line, + Space or − Space and tap a column. Fixes save on the device. "Share with band" puts them into a new songs.enc, and "Print sheet" makes a corrected PDF.

## Chart view
Above each song's chords, tap ▦ Chart to see them as a lead sheet (four bars a row, section boxes, % repeats, repeat signs), or ☰ Rows for the plain rows. In the chart, ✏️ Tap to edit lets you tap a bar to change its chords, set %, split or join bars, add or delete a bar, or type a whole section. Changes save as bar fixes, so "Share with band" puts them into songs.enc too.

🎯 Place notes (Chart): tap a chord, then pick the string and fret to play it from (for example E-5 instead of A-0). Playing the chart, the generated tab and Full song all use your choice. ↺ Auto gives the choice back to the app. Placements stay on the device and are part of the backup.

⇣ Scroll (Chart): the chart scrolls by itself, it follows the 🧩 Form order (parts, repeats and pauses) at the song's tempo, with no sound: it moves down while the music moves on, holds on a line that is played again, and jumps back when the Form repeats a part. With no Form, it goes through the chart as written. − / + change the speed (0.5× to 2×); ⏹ Stop scroll floats at the bottom right. Starting Play stops it. In the chart editor, "Type the whole section" has Select all, Copy all and Paste buttons.

## Practice and glossary
The tabs at the top switch between Songs, Practice and Glossary. Practice has scales (major, minors, pentatonics, blues, Dorian, Mixolydian) and triads (with inversions and all triads in a key) as tab, note names, fingering and a neck map. "Choose start on the neck" shows the whole neck: tap a note to make it the root and start at that string and fret. "Wait for me" and "Play in time" use the listening coach. The glossary explains bass terms and has a search box.

A− and A+ next to the tabs change the text size. In landscape the practice page fits on one screen.

## Listening coach
In a song's progression player tap 🎤 Coach, then 🎤 Listen and allow the microphone (pick an audio interface under Input if you have one). Tap ⏱ Calibrate once per device, then ▶ Start and play along. The coach checks each note's pitch against the chord and its timing against the click, and when you stop it lists the bars to practise, suggests a slower tempo, and offers 🔁 Loop bars for the worst spot. It runs fully in the browser, needs the https address (or localhost), and checks notes and timing, not plucking technique.

## Version history
Every push gets the next version number, one number per push, and a number is never used twice. The number in the header (after "Concert Pitch") is the current one.

Versions up to v3.7 keep their numbers. After that, 3.8 and 3.15 were each used for two pushes, so those pushes were renumbered in v3.20 (the number in the old commit message is in brackets):
- v3.8: Compact option in the chart (was v3.8)
- v3.9: Play counts 4 beats before starting (was v3.8)
- v3.10: Full song plays the whole arrangement (was v3.9)
- v3.11: 2-bar bass tab built from the chart (was v3.10)
- v3.12: next line stays on screen while the chart plays (was v3.11)
- v3.13: Practice > My exercises (was v3.12)
- v3.14: edit a saved exercise, download a backup (was v3.13)
- v3.15: slow practice pace, one note per click (was v3.14)
- v3.16: choose where a scale or triad starts on the neck (was v3.15)
- v3.17: 🎯 Place notes in the chart (was v3.15)
- v3.18: Select all / Copy all / Paste in the section editor, ⇣ Scroll play (was v3.16-3.17)
- v3.19: Scroll play follows the Form order and repeats (was v3.18)
- v3.20: version numbering fixed, this list added
- v3.21: backup and plain songs files download with the date and time in the name (songs.enc keeps its name)
- v3.22: backup now holds every song on the device (band and your own) and restores them; new 📂 Restore from a file button
- v3.23: ⬆ Upload to GitHub commits songs.enc from the app, keeping songs that are only online
- v3.24: tap the version number at the top to check for a new version now
- v3.25: clearer token steps in ⚙ GitHub upload setup (pick Contents under Permissions)
- v3.26: ♪ Bass notes switch (on by default) shows each chord as the note the bass plays (Bm7 → B, A/C# → C#); songs.enc keeps the full chords
- v3.27: chart editors open in a small window next to the tapped bar, chord or section name; Undo and Done stay at the bottom of the screen; Segno, Coda, To Coda, D.S., D.C., Fine, Break and your own text in the chart; new row after a bar; 📖 Page turn by tapping the chart's sides or with a pedal (🦶 Set pedal to teach it other keys)
- v3.28: the floating editor windows stay clear of the bottom bar, Undo/Done are easier to read, bigger § and ⊕ signs
- v3.39: Back face is a right-side smirk (left side ignored), with a Swap side button
- v3.38: Face turn: kissy face = next page, mouth to one side (or cheeks/eyebrows, your pick) = back
- v3.37: Face turn default "next" is now mouth to one side
- v3.36: Face turn: the "next" face is now puffed cheeks (tongue out did not register); tap "Next:" to switch to eyebrows up or mouth to one side
- v3.35: Face turn (tongue out = next page, kissy face = back, front camera) and a Fit button that shrinks the chart to one screen
- v3.34: removed Sound turn (a noisy stage would set it off)
- v3.33: page turn is a slide-and-fade flip; Place notes is now part of the chart edit window
- v3.32: while the chart plays, a tap on a bar stops it
- v3.30: page turns animate and keep the last line as the next page's first line; Scroll has a Glide / Pages mode that follows the BPM
- v3.29: Done editing / Done placing buttons are solid so the chart doesn't show through them

## Notes
- Your notes, tempos, edits and setlist order stay on each device only (use Backup in the setlist editor).
- Anyone who has `songs.enc` and guesses the passphrase can read the songs, so keep the passphrase long and private. Changing it means making a new `songs.enc`; devices that already unlocked keep their copy.
