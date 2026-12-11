/**
 * renderer.js — draws the words, per-character states, caret and scrolling.
 *
 * It is a "dumb" view: it receives engine state and paints it. It never
 * decides anything about typing. Only the words that changed are rebuilt on a
 * key press, which keeps typing instant even in long tests.
 *
 * Character classes: (none) untyped · correct · incorrect · extra.
 * Words that were left with mistakes get a `word-error` underline.
 *
 * Code: a line-break token is drawn as a small ↵ "word" that the player
 * types with Enter. After it the renderer adds a full-width spacer (which
 * forces a new line) and a blank `indent` element, so the next line starts
 * indented without the player typing any spaces.
 */

import { ACTIVE_LINE_INDEX, LINE_BREAK_GLYPH } from '../config.js';
import { el } from '../utils/dom.js';
import { breakIndent, isBreakToken } from '../utils/text.js';

/**
 * @param {{wordsElement: HTMLElement, caretElement: HTMLElement}} elements
 * @returns {{setWords: Function, update: Function, appendWords: Function, refresh: Function}}
 */
export function createRenderer({ wordsElement, caretElement }) {
  let wordElements = [];
  /** Spacer and indent elements between lines; they are not words. */
  let layoutElements = [];
  let zenMode = false;
  let caretTarget = { index: 0, typedLength: 0 };

  /** Create the element for the next word (words are always created in order). */
  function createWordElement(target) {
    const isBreak = !zenMode && isBreakToken(target);
    const word = el('span', { className: isBreak ? 'word word-break' : 'word' });
    wordsElement.append(word);
    wordElements.push(word);
    if (isBreak) {
      const spacer = el('span', { className: 'line-break' });
      wordsElement.append(spacer);
      layoutElements.push(spacer);
      const indent = breakIndent(target);
      if (indent > 0) {
        // The flex column-gap already supplies one character of the indent.
        const blank = el('span', { className: 'indent' });
        blank.style.width = `${indent - 1}ch`;
        wordsElement.append(blank);
        layoutElements.push(blank);
      }
    }
  }

  /** Character class for position `j` of a word. */
  function characterStatus(target, typed, j) {
    if (j >= typed.length) return null;
    if (zenMode) return 'correct';
    if (j >= target.length) return 'extra';
    return typed[j] === target[j] ? 'correct' : 'incorrect';
  }

  /** A line break shows one ↵ glyph, correct once Enter was pressed. */
  function renderBreak(i, typed) {
    const status = typed === '' ? '' : ' correct';
    wordElements[i].replaceChildren(el('span', { className: `char${status}`, text: LINE_BREAK_GLYPH }));
  }

  function renderWord(i, target, typed, isPast) {
    if (wordElements.length === i) createWordElement(target);
    if (!zenMode && isBreakToken(target)) {
      renderBreak(i, typed);
      return;
    }
    const length = zenMode ? typed.length : Math.max(target.length, typed.length);
    const characters = [];
    for (let j = 0; j < length; j += 1) {
      const status = characterStatus(target, typed, j);
      const shown = j < target.length && !zenMode ? target[j] : typed[j];
      characters.push(el('span', { className: status ? `char ${status}` : 'char', text: shown }));
    }
    wordElements[i].replaceChildren(...characters);
    wordElements[i].classList.toggle('word-error', !zenMode && isPast && typed !== target);
  }

  /** Run `change` with CSS transitions off, so it takes effect instantly. */
  function withoutTransitions(change) {
    wordsElement.style.transition = 'none';
    caretElement.style.transition = 'none';
    change();
    void wordsElement.offsetWidth; // force layout before transitions come back
    wordsElement.style.transition = '';
    caretElement.style.transition = '';
  }

  /** Keep the active line on the second visible line once the text scrolls. */
  function scrollToWord(wordElement) {
    const wordRect = wordElement.getBoundingClientRect();
    const lineTop = wordRect.top - wordsElement.getBoundingClientRect().top;
    const offset = Math.max(0, lineTop - ACTIVE_LINE_INDEX * wordRect.height);
    wordsElement.style.transform = `translateY(${-offset}px)`;
  }

  function placeCaret() {
    const wordElement = wordElements[caretTarget.index];
    if (!wordElement) return;
    scrollToWord(wordElement);

    const containerRect = wordsElement.getBoundingClientRect();
    const characters = wordElement.children;
    const { typedLength } = caretTarget;
    let x;
    let y;
    if (characters.length === 0) {
      const rect = wordElement.getBoundingClientRect();
      [x, y] = [rect.left, rect.top];
    } else if (typedLength < characters.length) {
      const rect = characters[typedLength].getBoundingClientRect();
      [x, y] = [rect.left, rect.top];
    } else {
      const rect = characters[characters.length - 1].getBoundingClientRect();
      [x, y] = [rect.right, rect.top];
    }
    caretElement.style.transform = `translate(${x - containerRect.left}px, ${y - containerRect.top}px)`;
  }

  return {
    /**
     * Replace all text (start of a test).
     * @param {string[]} targets - Target words ('' placeholder in zen mode).
     * @param {{zen: boolean}} options
     */
    setWords(targets, { zen }) {
      zenMode = zen;
      withoutTransitions(() => {
        wordElements.forEach((word) => word.remove());
        layoutElements.forEach((item) => item.remove());
        wordElements = [];
        layoutElements = [];
        targets.forEach((target, i) => renderWord(i, target, '', false));
        wordsElement.style.transform = 'translateY(0)';
        caretTarget = { index: 0, typedLength: 0 };
        placeCaret();
      });
    },

    /**
     * Repaint changed words and move the caret.
     * @param {{targets: string[], typed: string[], index: number}} state - Engine state.
     * @param {number[]} indices - Word indices that changed.
     */
    update(state, indices) {
      for (const i of indices) {
        if (i < state.targets.length) {
          renderWord(i, state.targets[i], state.typed[i] ?? '', i < state.index);
        }
      }
      caretTarget = { index: state.index, typedLength: (state.typed[state.index] ?? '').length };
      placeCaret();
    },

    /** Add words at the end (time mode keeps the text topped up). */
    appendWords(moreWords) {
      const start = wordElements.length;
      moreWords.forEach((target, k) => renderWord(start + k, target, '', false));
    },

    /** Re-measure after a resize or font load. */
    refresh() {
      withoutTransitions(placeCaret);
    },
  };
}
