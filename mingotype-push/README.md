# mingotype

A calm, minimalist typing test with a flamingo twist. Gray and pale pink, no distractions, built for touch-typing practice.

> **Screenshot:** _placeholder. Add `docs/screenshot.png` and replace this line with `![Mingotype](docs/screenshot.png)`._

Built with vanilla HTML, CSS, and JavaScript (ES modules). No frameworks, no build step, no backend, no chart library.

## Features

- **Four modes:** time (15 / 30 / 60 / 120 s), words (10 / 25 / 50 / 100), quote (all / short / medium / long), and zen (free typing, no timer, no scoring).
- **Three kinds of content:** `english` (original sentences and passages), `code` (with a language selector: python, java, c, js), and `symbols` (bracket, operator, and number-row drills).
- **Focused typing:** monospace text, three visible lines, per-character states (untyped, correct, incorrect, extra), a smoothly animated caret, and whole-word deletion.
- **Live feedback:** time left or word progress, plus live WPM.
- **Results:** WPM, accuracy, raw WPM, consistency, character breakdown (correct / incorrect / extra / missed), time, and a WPM-over-time chart with raw WPM and error markers.
- **Personal bests** per mode and amount (and per language for code), with a "new personal best" badge.
- **History** of the last 50 tests, with a confirmed "clear history".
- **Accessible and responsive:** visible focus states, ARIA labels, keyboard-navigable menu, `prefers-reduced-motion` support, laptop-to-tablet layout, and a friendly message on phones.
- **Safe storage:** works even if `localStorage` is blocked or corrupted.

## Run it

ES modules need a web server (opening `index.html` straight from disk will not work).

```bash
# either
python3 -m http.server 8000
# or
npx serve .
```

Then open <http://localhost:8000>.

Fonts (JetBrains Mono and Nunito) load from Google Fonts. Offline, the app falls back to system fonts.

## Keyboard shortcuts

| Key | Action |
|---|---|
| Tab / Enter | Restart test |
| Esc | Leave the typing area, close dialogs, leave history or results |
| Ctrl / Alt + Backspace | Delete previous word |
| Shift + Enter | Finish Zen mode |
| Space | Finish the current word (and never scrolls the page) |

The test starts on your first keystroke. If you click away, a "click here to focus" overlay appears; typing any key brings focus back.

## How scoring works

- **WPM** = (correct characters / 5) / minutes. Spaces after correct words count.
- **Raw WPM** = (all typed characters / 5) / minutes.
- **Accuracy** = correct keystrokes / total keystrokes. Backspace is not counted.
- **Consistency** is based on the standard deviation of per-second WPM relative to its mean (100% = perfectly steady).

## Project structure

```
index.html            page shell
src/
  main.js             entry point, wires modules together
  config.js           every constant (no magic numbers elsewhere)
  state.js            tiny observable store
  engine/             typing engine, timer, stats, text generator, session
  data/               sentences, passages, code snippets, symbol drills
  ui/                 renderer, mode bar, results, chart, history, focus, keyboard, dialog
  storage/            localStorage wrapper (validated, never throws)
  utils/              dom, random, text, format helpers
styles/               variables (palette), base, typing, results, components
tests/                browser-run tests (stats, storage, content, generator)
docs/                 ARCHITECTURE, CONTENT_GUIDE, CONTRIBUTING
```

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for how the modules fit together.

## Tests

Serve the project and open `/tests/stats.test.html` (scoring math and storage) and `/tests/content.test.html` (content rules and text generator). Each page prints PASS/FAIL lines.

## Add content

Add a string to the right list in `src/data/` and the `length` tag is computed for you. Read [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md) first: all content must be original, plain ASCII, and punctuation-balanced. The content test page checks the rules automatically.

## Roadmap

- Punctuation and numbers toggles for english mode
- Custom word lists and custom text
- Per-key accuracy heatmap and slow-key report
- Theme switcher (the palette lives in `styles/variables.css`)
- Export and import of history
- Sound options

## License

Add a license of your choice before publishing.
