# Polkadot's Rodent Utopia: notes for agents

Plain JavaScript, no build step. Open `index.html` to play. Every push to `main` runs the tests and publishes the site.

## Design rules

- **The game is for 10-year-olds.** Short, plain words, and little waiting before they can play.
- **The sound button is always a speaker icon**, with an x through it when the sound is off. Never write "Sound on" or "Sound off" on it. Use `<button class="sound">` and `speakers()` in `art.js`.
- **Prefer fewer buttons.** Before adding one, see if something already on the page can do the job.
- **Button text sits in the middle of its button**, up and down as well as sideways. `fonts/grandstander.woff2` has corrected line metrics for this, so do not load Grandstander from Google Fonts.
- Everything must work on a phone, upright and sideways, and on a computer.
- Bugs are fought and chased away, never caught. Only rodents are caught.

## Code rules

- The scripts of a page share one global scope, so top-level names must be unique across all the files it loads.
- A new folder that the site needs must be added to the copy step in `.github/workflows/pages.yml`.
- `docs/` and `.scratch/` are private. Never publish or commit anything in them.

## Checks

```bash
node --test test/*.test.mjs
```
