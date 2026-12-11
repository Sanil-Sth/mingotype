/**
 * textGenerator.js — builds the list of target words for a test.
 *
 * - time / words: sample entries at random, split them into words, and never
 *   repeat the same word twice in a row (also across entry boundaries).
 * - quote: pick one entry, optionally filtered by length.
 * - code: whole programs, chained one after another (see createCodeStream).
 * - zen: no target text at all.
 */

import { BREAKS_BETWEEN_PROGRAMS, TIME_MODE_INITIAL_WORDS } from '../config.js';
import { SENTENCES } from '../data/sentences.js';
import { PASSAGES } from '../data/passages.js';
import { CODE_SNIPPETS } from '../data/codeSnippets.js';
import { SYMBOL_DRILLS } from '../data/symbolDrills.js';
import { pickDifferent, pickRandom, shuffle } from '../utils/random.js';
import { countWordTokens, isBreakToken, makeBreakToken, tokenize, tokenizeProgram, wordKey } from '../utils/text.js';

/** Entries used for streams of words (time and words modes). */
const WORD_SOURCES = Object.freeze({
  english: SENTENCES,
  code: CODE_SNIPPETS,
  symbols: SYMBOL_DRILLS,
});

/** Entries used for single quotes (quote mode). */
const QUOTE_SOURCES = Object.freeze({
  english: [...PASSAGES, ...SENTENCES],
  code: CODE_SNIPPETS,
  symbols: SYMBOL_DRILLS,
});

/**
 * The entries to draw from. Code is narrowed to the chosen language.
 * @param {Object<string, Array<object>>} sources - WORD_SOURCES or QUOTE_SOURCES.
 * @param {string} content
 * @param {string} [language] - Only used when content is "code".
 * @returns {Array<object>}
 */
function poolFor(sources, content, language) {
  const pool = sources[content];
  if (content !== 'code' || !language) return pool;
  const matching = pool.filter((entry) => entry.language === language);
  return matching.length > 0 ? matching : pool;
}

/** Safety valve so a tiny, repetitive pool can never loop forever. */
const MAX_SAMPLING_ROUNDS_PER_WORD = 20;

/**
 * Sample `count` words from entries, never repeating a word back to back.
 * @param {Array<{text: string}>} entries
 * @param {number} count
 * @param {string|null} [previousWord] - Word that precedes the new ones.
 * @param {() => number} [rng]
 * @returns {string[]}
 */
export function sampleWords(entries, count, previousWord = null, rng = Math.random) {
  const words = [];
  let previousKey = previousWord === null ? null : wordKey(previousWord);
  let previousEntry = null;
  let rounds = 0;
  const maxRounds = count * MAX_SAMPLING_ROUNDS_PER_WORD;

  while (words.length < count && rounds < maxRounds) {
    rounds += 1;
    const entry = pickDifferent(entries, previousEntry, rng);
    previousEntry = entry;
    for (const word of tokenize(entry.text)) {
      const key = wordKey(word);
      if (key === previousKey) continue;
      words.push(word);
      previousKey = key;
      if (words.length >= count) break;
    }
  }
  return words;
}

/**
 * An endless supply of code, one whole program after another. Programs come
 * from a shuffled bag (so none repeats until all were used, and never twice in
 * a row), and a blank line separates one program from the next.
 * @param {string} language
 * @param {() => number} [rng]
 * @returns {{take: (minWords: number) => string[], markStarted: () => void}}
 */
export function createCodeStream(language, rng = Math.random) {
  const pool = poolFor(WORD_SOURCES, 'code', language);
  let bag = [];
  let lastEntry = null;
  let started = false;

  function nextEntry() {
    if (bag.length === 0) {
      bag = shuffle(pool, rng);
      // Don't start a fresh bag with the program that just finished.
      if (bag.length > 1 && bag[0] === lastEntry) bag.push(bag.shift());
    }
    lastEntry = bag.shift();
    return lastEntry;
  }

  return {
    /** Tell the stream a program is already on screen, so the next one gets a blank line first. */
    markStarted() {
      started = true;
    },

    /**
     * Whole programs until there are at least `minWords` words.
     * @param {number} minWords
     * @returns {string[]} Words and line-break tokens.
     */
    take(minWords) {
      const tokens = [];
      while (countWordTokens(tokens) < minWords) {
        if (started) {
          for (let i = 0; i < BREAKS_BETWEEN_PROGRAMS; i += 1) tokens.push(makeBreakToken(0));
        }
        tokens.push(...tokenizeProgram(nextEntry().text));
        started = true;
      }
      return tokens;
    },
  };
}

/**
 * Cut a token list down to `count` words (line breaks inside are kept), so it
 * always ends on a word rather than a dangling line break.
 * @param {string[]} tokens
 * @param {number} count
 * @returns {string[]}
 */
export function trimToWords(tokens, count) {
  let seen = 0;
  for (let i = 0; i < tokens.length; i += 1) {
    if (!isBreakToken(tokens[i])) seen += 1;
    if (seen === count) return tokens.slice(0, i + 1);
  }
  return tokens;
}

/**
 * Pick one quote, honouring the length filter when possible.
 * @param {string} content - "english" | "code" | "symbols".
 * @param {string} lengthFilter - "all" | "short" | "medium" | "long".
 * @param {string|null} avoidText - A quote to avoid repeating immediately.
 * @param {() => number} [rng]
 * @param {string} [language] - Code language, when content is "code".
 * @returns {string[]} The quote as words.
 */
export function pickQuote(content, lengthFilter, avoidText = null, rng = Math.random, language = undefined) {
  const pool = poolFor(QUOTE_SOURCES, content, language);
  const matching = lengthFilter === 'all' ? pool : pool.filter((entry) => entry.length === lengthFilter);
  const sameAsBefore = (entry) =>
    (content === 'code' ? tokenizeProgram(entry.text).join(' ') : entry.text) === avoidText;
  const candidates = (matching.length > 0 ? matching : pool).filter((entry) => !sameAsBefore(entry));
  const entry = pickRandom(candidates.length > 0 ? candidates : pool, rng);
  return content === 'code' ? tokenizeProgram(entry.text) : tokenize(entry.text);
}

/**
 * Build the target words for a new test.
 * @param {{mode: string, content: string, amounts: Object}} settings
 * @param {{rng?: () => number, avoidText?: string|null, codeStream?: {take: Function}|null}} [options]
 *   `avoidText` is the previous test's text, so quote mode doesn't repeat it.
 *   `codeStream` (from createCodeStream) supplies code for time and words modes.
 * @returns {string[]}
 */
export function generateWords(settings, { rng = Math.random, avoidText = null, codeStream = null } = {}) {
  const { mode, content, language, amounts } = settings;
  const wordPool = poolFor(WORD_SOURCES, content, language);
  const stream = content === 'code' ? (codeStream ?? createCodeStream(language, rng)) : null;
  switch (mode) {
    case 'time':
      return stream ? stream.take(TIME_MODE_INITIAL_WORDS) : sampleWords(wordPool, TIME_MODE_INITIAL_WORDS, null, rng);
    case 'words':
      return stream ? trimToWords(stream.take(amounts.words), amounts.words) : sampleWords(wordPool, amounts.words, null, rng);
    case 'quote':
      return pickQuote(content, amounts.quote, avoidText, rng, language);
    default:
      return []; // zen
  }
}

/**
 * More words for a running time test, continuing after `previousWord`.
 * @param {{content: string, language?: string}} settings
 * @param {number} count
 * @param {string} previousWord
 * @param {() => number} [rng]
 * @param {{take: Function}|null} [codeStream] - Continues the code the test started with.
 * @returns {string[]}
 */
export function generateMoreWords(settings, count, previousWord, rng = Math.random, codeStream = null) {
  if (settings.content === 'code' && codeStream) return codeStream.take(count);
  return sampleWords(poolFor(WORD_SOURCES, settings.content, settings.language), count, previousWord, rng);
}
