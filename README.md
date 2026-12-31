# Poppycock

An app for learning codes, one short class at a time. Morse, NATO, Braille and Auslan (Watch and Sign) are ready.

It is a plain web app with no build step. It installs to a phone's home screen and works offline.

- `index.html`, `styles.css`, `app.js`: the app. Course content and levels are at the top of `app.js`.
- `chat.js`: what Poppy asks in the Chat pane. Add prompts here.
- `nato.js`: NATO words, wrong answers and prompts.
- `braille.js`: Unified English Braille cells, shortcuts, practice text, prompts, and the stylus and machine drawings.
- Practise in order (`#run-<language>-<set>-<first|memory>`): goes through one set without touching class progress.
- `auslan.js`: which Auslan Signbank clip goes with each word. Clips play unaltered from https://auslan.org.au (CC BY-NC-ND 4.0), or from the Internet Archive's copy if that is down, and need a connection; only the two in `clips/` are copied here, unaltered.
- `words.js`: dictionary for spotting typos in Chat, from SCOWL (`words-licence.txt`).
- `sw.js`: keeps an offline copy. Add any new file to its `FILES` list and raise the version in `CACHE`.
- `manifest.webmanifest`, `icon*`: name, colours and icons used when installed.
- `fonts/`: DynaPuff and Gabarito, under the SIL Open Font License.
- `design/`: logo options, not part of the app.

To run it locally: `python3 -m http.server`, then open http://localhost:8000.
