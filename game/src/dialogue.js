// dialogue.js — the talk box: shows one line at a time, remembers the queue,
// closes on Continue, Enter or Esc. Nothing here touches the scene.

export function createDialogue(root) {
  const box = root.querySelector('#dialogue');
  const speakerEl = root.querySelector('#speaker');
  const lineEl = root.querySelector('#line');
  const continueBtn = root.querySelector('#continue');
  let queue = [];
  let onDone = null;

  function showNext() {
    if (queue.length === 0) { close(); return; }
    const [speaker, line] = queue.shift();
    speakerEl.textContent = speaker;
    lineEl.textContent = line;
  }

  function open(lines, done) {
    queue = lines.slice();
    onDone = done || null;
    box.hidden = false;
    showNext();
    continueBtn.focus();
  }

  function close() {
    queue = [];
    box.hidden = true;
    if (onDone) { const cb = onDone; onDone = null; cb(); }
  }

  function isOpen() { return !box.hidden; }

  continueBtn.addEventListener('click', showNext);
  return { open, close, isOpen };
}
