// inventory.js — Mira's satchel: two object slots, always visible at the
// bottom of the screen. Items are picked up by clicking hotspots; clicking
// a held item selects it and shows its description.

import { ITEM_DEFS } from './config.js';

const ICONS = {
  oil: '<svg class="icon" viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="18" cy="26" rx="13" ry="10" fill="#c9a24d"/><rect x="15" y="10" width="6" height="10" fill="#c9a24d"/><path d="M21 12 Q30 14 28 24 L24 24 Q25 17 21 16 Z" fill="#c9a24d"/><rect x="13" y="7" width="10" height="4" fill="#8a6b2f"/></svg>',
  flint: '<svg class="icon" viewBox="0 0 40 40" aria-hidden="true"><path d="M8 30 L18 10 L32 26 L26 32 L12 32 Z" fill="#7a7a85"/><path d="M14 24 L20 14 L26 24 Z" fill="#b9b9c5"/></svg>',
};

export function createInventory(root, onSelect) {
  const list = root.querySelector('#items');
  const held = new Set();
  let selected = null;

  function render() {
    list.innerHTML = '';
    for (const id of ['oil', 'flint']) {
      const li = document.createElement('li');
      if (held.has(id)) {
        const def = ITEM_DEFS[id];
        li.innerHTML = `${ICONS[id]}<span>${def.name}</span>`;
        li.tabIndex = 0;
        li.setAttribute('role', 'button');
        li.setAttribute('aria-label', `${def.name}: ${def.blurb}`);
        li.addEventListener('click', () => select(id, li));
        li.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(id, li); }
        });
      } else {
        li.className = 'empty';
        li.innerHTML = '<span>— empty —</span>';
      }
      list.appendChild(li);
    }
  }

  function select(id, li) {
    selected = id;
    for (const el of list.querySelectorAll('li')) el.classList.remove('selected');
    li.classList.add('selected');
    onSelect(ITEM_DEFS[id]);
  }

  function add(id) { held.add(id); render(); }
  function has(id) { return held.has(id); }
  function count() { return held.size; }
  function focusFirst() {
    const first = list.querySelector('li[tabindex]');
    if (first) first.focus();
  }

  render();
  return { add, has, count, focusFirst };
}
