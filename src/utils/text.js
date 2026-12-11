/**
 * text.js — pure helpers for splitting text into typeable words and for
 * tagging content entries with a length bucket.
 */

/**
 * Split text into words on any whitespace (newlines included).
 * @param {string} text
 * @returns {string[]}
 */
export function tokenize(text) {
  return text.split(/\s+/).filter(Boolean);
}

/**
 * A comparison key for "is this the same word?". Ignores case and
 * punctuation ("The," equals "the"); for pure symbols it falls back to the
 * raw token so "{}" and "[]" stay different.
 * @param {string} word
 * @returns {string}
 */
export function wordKey(word) {
  const letters = word.toLowerCase().replace(/[^a-z0-9]/g, '');
  return letters || word;
}

/**
 * Classify text as short / medium / long by character count.
 * @param {string} text
 * @param {{short: number, medium: number}} limits
 * @returns {'short'|'medium'|'long'}
 */
export function classifyLength(text, limits) {
  if (text.length <= limits.short) return 'short';
  if (text.length <= limits.medium) return 'medium';
  return 'long';
}

/**
 * Turn plain strings into `{ text, length }` entries.
 * @param {string[]} texts
 * @param {{short: number, medium: number}} limits
 * @returns {Array<{text: string, length: 'short'|'medium'|'long'}>}
 */
export function buildEntries(texts, limits) {
  return texts.map((text) => ({ text, length: classifyLength(text, limits) }));
}

// ------------------------------------------------------------ code layout
//
// Code is typed as a list of words like any other text, plus "line-break
// tokens". A line-break token is the string "\n" followed by the indentation of
// the NEXT line, e.g. "\n    " (a break, then four spaces). The player types
// it by pressing Enter; the indentation is shown but filled in automatically,
// like an editor's auto-indent.

/** The one character a player must type for a line-break token. */
const LINE_BREAK_CHARACTER = '\n';

/**
 * Is this word a line-break token?
 * @param {string|undefined} word
 * @returns {boolean}
 */
export function isBreakToken(word) {
  return typeof word === 'string' && word.startsWith(LINE_BREAK_CHARACTER);
}

/**
 * What must actually be typed for a word: the word itself, or just "\n" for a
 * line-break token (its indentation is automatic).
 * @param {string} word
 * @returns {string}
 */
export function typedTarget(word) {
  return isBreakToken(word) ? LINE_BREAK_CHARACTER : word;
}

/**
 * Number of indentation spaces carried by a line-break token.
 * @param {string} word
 * @returns {number}
 */
export function breakIndent(word) {
  return word.length - LINE_BREAK_CHARACTER.length;
}

/**
 * Make a line-break token.
 * @param {number} [indent=0] - Indentation of the line that follows.
 * @returns {string}
 */
export function makeBreakToken(indent = 0) {
  return LINE_BREAK_CHARACTER + ' '.repeat(indent);
}

/**
 * Count the words in a token list, ignoring line-break tokens.
 * @param {string[]} tokens
 * @returns {number}
 */
export function countWordTokens(tokens) {
  return tokens.filter((token) => !isBreakToken(token)).length;
}

/**
 * Turn a multi-line program into tokens: its words, with a line-break token
 * (carrying the next line's indentation) at the end of every line but the last.
 * @param {string} program
 * @returns {string[]}
 */
export function tokenizeProgram(program) {
  const lines = program.split('\n');
  const tokens = [];
  lines.forEach((line, i) => {
    tokens.push(...tokenize(line));
    if (i < lines.length - 1) {
      const nextIndent = lines[i + 1].length - lines[i + 1].trimStart().length;
      tokens.push(makeBreakToken(nextIndent));
    }
  });
  return tokens;
}
