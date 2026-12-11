/**
 * keyboard.js — routes key presses from the typing area.
 *
 *   Tab / Enter          restart the test (Enter types a line break in code tests)
 *   Shift+Enter          finish a zen session
 *   Esc                  leave the typing area (so Tab can reach the menu)
 *   everything else      passed to the typing engine via `onKey`
 *
 * Space is always prevented so the page never scrolls, and every typed
 * character is prevented so browser "quick find" shortcuts (like ' or /)
 * don't pop up.
 */

/**
 * @param {object} options
 * @param {HTMLElement} options.area - The focusable typing area.
 * @param {() => string} options.getView - Current view name.
 * @param {() => boolean} options.isZen - Whether the current mode is zen.
 * @param {() => boolean} options.enterTypesLines - True in code tests, where Enter is a typing key.
 * @param {(event: KeyboardEvent) => boolean} options.onKey - Typing handler; true if it consumed the key.
 * @param {() => void} options.onRestart
 * @param {() => void} options.onFinishZen
 * @param {() => void} options.onEscape
 */
export function attachKeyboard({ area, getView, isZen, enterTypesLines, onKey, onRestart, onFinishZen, onEscape }) {
  const hasShortcutModifier = (event) => event.ctrlKey || event.metaKey || event.altKey;

  function handleKeydown(event) {
    if (event.key === 'Escape') {
      area.blur();
      onEscape();
      return;
    }
    if (event.key === 'Tab' && !event.shiftKey && !hasShortcutModifier(event)) {
      event.preventDefault();
      onRestart();
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      if (event.shiftKey && isZen()) onFinishZen();
      else if (enterTypesLines() && !event.shiftKey) onKey(event);
      else onRestart();
      return;
    }
    const consumed = onKey(event);
    if (consumed || event.key === ' ') event.preventDefault();
  }

  area.addEventListener('keydown', handleKeydown);

  // Typing while nothing is focused brings focus back to the text, like Monkeytype does.
  document.addEventListener('keydown', (event) => {
    if (getView() !== 'test' || document.activeElement !== document.body) return;
    if (document.querySelector('dialog[open]')) return;
    const isTypingKey = event.key.length === 1 || event.key === 'Backspace' || (event.key === 'Enter' && enterTypesLines());
    if (!isTypingKey || event.ctrlKey || event.metaKey) return;
    area.focus({ preventScroll: true });
    handleKeydown(event);
  });
}
