# Poppycock

An app for learning codes, one short class at a time. Morse is ready; NATO, Braille and Auslan are placeholders.

It is a plain web app with no build step. It installs to a phone's home screen and works offline.

- `index.html`, `styles.css`, `app.js`: the app. Course content and levels are at the top of `app.js`.
- `chat.js`: what Poppy asks in the Chat pane. Add prompts here.
- `words.js`: dictionary for spotting typos in Chat, from SCOWL (`words-licence.txt`).
- `sw.js`: keeps an offline copy. Add any new file to its `FILES` list and raise the version in `CACHE`.
- `manifest.webmanifest`, `icon*`: name, colours and icons used when installed.
- `fonts/`: DynaPuff and Gabarito, under the SIL Open Font License.
- `design/`: logo options, not part of the app.

To run it locally: `python3 -m http.server`, then open http://localhost:8000.
