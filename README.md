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
Change songs on your device, tap "Make encrypted file for the band" again, and replace `songs.enc` in the repo.

## Backing track (YouTube)
In a song's progression tap 🎵 Track, paste a YouTube link, play it and tap "Bar 1 is here" at the song's first bar. Then ▶ Start gives a count-in and starts the video on the downbeat, and the bars follow the video. Needs internet and the https address. Marks, BPM and audio delay are saved per song and travel inside songs.enc.

## Notes
- Your notes, tempos, edits and setlist order stay on each device only (use Backup in the setlist editor).
- Anyone who has `songs.enc` and guesses the passphrase can read the songs, so keep the passphrase long and private. Changing it means making a new `songs.enc`; devices that already unlocked keep their copy.
