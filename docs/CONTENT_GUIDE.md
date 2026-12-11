# Content guide

How to add typing content to Mingotype.

## Where content lives

| File | Contents | Used by |
|---|---|---|
| `src/data/sentences.js` | Single sentences, grouped by topic | time, words, and quote modes (english) |
| `src/data/passages.js` | 2 to 4 sentence passages | quote mode (english) |
| `src/data/codeSnippets.js` | Whole multi-line programs, one per `String.raw` template, tagged with a language (python, java, c, js) | all modes (code) |
| `src/data/symbolDrills.js` | Rhythmic symbol and number patterns | all modes (symbols) |

To add something, append a string to the right array. The `length` tag (`short`, `medium`, `long`) is computed from the character count using `LENGTH_LIMITS` in `config.js`, so you never tag entries by hand.

## Rules for new content

1. **Original only.** Write it yourself. Do not copy or paraphrase closely from books, songs, poems, articles, websites, or code under restrictive licenses. Short generic code idioms are fine.
2. **Plain, pleasant English** about everyday topics: nature, travel, learning, food, science, habits.
3. **Plain ASCII only.** Straight quotes (`'` and `"`), hyphens, no curly quotes, em dashes, or accents. Every character must be typeable on a standard keyboard.
4. **Nothing offensive, political, or distressing.** Avoid rare proper nouns and awkward letter clusters.
5. **No duplicates.** The content test fails on repeated entries.

## Length targets

| Type | Target |
|---|---|
| Sentence | 40 to 190 characters (short up to 80, medium up to 160, long beyond) |
| Passage | 2 to 4 sentences, roughly 100 to 330 characters |
| Code program | 4 to 12 lines; about 90 to 530 characters (short up to 200, medium up to 280, long beyond) |
| Symbol drill | One rhythmic line, 15 to 60 characters |

Keep a healthy mix of lengths so quote mode's length filter always has options.

## Punctuation balance

Across the whole set, aim for roughly:

- most entries end with a period,
- about one in ten is a question (`?`),
- about one in five contains a comma,
- about one in six contains an apostrophe (contractions such as `it's`, `don't`),
- a few contain a colon, semicolon, quotation marks, or a hyphenated word.

Mixed case should happen naturally (sentence starts, `I`, rare proper nouns). Do not overdo punctuation in any single entry.

## Code snippets

- Write each entry as a **complete, runnable program** in real code format: normal indentation with spaces (never tabs), one statement per line, no blank lines inside, no trailing spaces.
- **The first line must be a comment** describing what the program does (`// ...` for js, java and c; `# ...` for python).
- Keep programs short and simple (a classic algorithm or function plus a line that calls it).
- Programs are chained: when one finishes, a blank line follows and the next program continues. Each program must therefore stand alone.
- Players type the words and press Enter at the end of each line. Indentation is filled in for them, so use consistent indentation (2 or 4 spaces).
- Check that new programs compile and run (`node`, `python3`, `javac` plus `java`, `gcc`) before adding them.
- Emphasize practice value: brackets `() [] {}`, operators `= + - * / % == !=`, quotes, semicolons, underscores, and digits.
- Tag the language (`python`, `java`, `c`, `js`) on the entry. The list of languages is `CODE_LANGUAGES` in `config.js`; keep at least 10 programs per language.

## Symbol drills

Short, rhythmic, and repetitive, such as `{} [] () <> ;;` or `1234 5678`. Use spaces between chunks, because spaces are where the typing engine moves to the next word.

## Check your work

Open `/tests/content.test.html` through a static server. It verifies counts, length tags, ASCII-only text, duplicates, passage sentence counts, symbol coverage, and that the generator never repeats a word back to back.
