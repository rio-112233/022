// hotspots.js — the clickable things in the scene. Each hotspot is a real
// <button> placed over the canvas at its scene position, so mouse and
// keyboard (Tab, Enter, Space) both reach it, and it visibly looks usable.

import { HOTSPOT_DEFS } from './config.js';

export function createHotspots(root, onActivate) {
  const layer = root.querySelector('#hotspots');
  const buttons = new Map();

  for (const def of HOTSPOT_DEFS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hotspot';
    btn.dataset.id = def.id;
    btn.style.left = `${def.x * 100}%`;
    btn.style.top = `${def.y * 100}%`;
    btn.innerHTML = `<span class="dot" aria-hidden="true"></span>${def.label}`;
    btn.setAttribute('aria-label', `${def.label}. ${def.hint}`);
    btn.addEventListener('click', () => onActivate(def.id));
    layer.appendChild(btn);
    buttons.set(def.id, btn);
  }

  function setEnabled(id, enabled) {
    const btn = buttons.get(id);
    if (btn) btn.disabled = !enabled;
  }

  function setLabel(id, label) {
    const btn = buttons.get(id);
    if (btn) btn.innerHTML = `<span class="dot" aria-hidden="true"></span>${label}`;
  }

  // A collected item or a finished goal leaves the scene: hide its button
  // so only live, usable hotspots stay visible.
  function setVisible(id, visible) {
    const btn = buttons.get(id);
    if (btn) btn.style.display = visible ? '' : 'none';
  }

  function focusFirst() {
    const first = [...buttons.values()].find((b) => !b.disabled);
    if (first) first.focus();
  }

  return { setEnabled, setLabel, setVisible, focusFirst };
}
