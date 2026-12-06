// main.js — bootstrap: wires the canvas, dialogue, inventory, hotspots and
// engine together, adds keyboard play, and exposes a tiny hook (?shot=...)
// so the maker can stage screenshots from the game's own code.

import { paintScene } from './scene.js';
import { createDialogue } from './dialogue.js';
import { createInventory } from './inventory.js';
import { createHotspots } from './hotspots.js';
import { createEngine } from './engine.js';

const root = document.querySelector('#stage');
const canvas = root.querySelector('#scene');
const toastEl = root.querySelector('#toast');
const objectiveEl = root.querySelector('#objective');
const endingEl = root.querySelector('#ending');
const endingLineEl = root.querySelector('#ending-line');
let toastTimer = 0;

function toast(text) {
  toastEl.textContent = text;
  toastEl.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove('show'), 3200);
}

function setObjective(text) { objectiveEl.textContent = text; }

function showEnding(line) {
  endingLineEl.textContent = line;
  endingEl.hidden = false;
  root.querySelector('#play-again').focus();
}

const dialogue = createDialogue(root);
const inventory = createInventory(root, (item) => toast(item.blurb));
const hotspots = createHotspots(root, (id) => engine.activate(id));
const engine = createEngine({
  dialogue,
  inventory,
  hotspots,
  paint: (state) => paintScene(canvas, state),
  toast,
  setObjective,
  showEnding,
});

paintScene(canvas, engine.state);

root.querySelector('#play-again').addEventListener('click', () => window.location.reload());

// Keyboard play: Esc closes talk, I focuses the satchel.
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && dialogue.isOpen()) {
    e.preventDefault();
    dialogue.close();
    hotspots.focusFirst();
  } else if ((e.key === 'i' || e.key === 'I') && !dialogue.isOpen()) {
    e.preventDefault();
    inventory.focusFirst();
  }
});

// Screenshot staging (?shot=cover|dialogue|win): plays the game through its
// own handlers so the screenshots are real renders of real play.
const shot = new URLSearchParams(window.location.search).get('shot');
if (shot === 'cover' || shot === 'dialogue' || shot === 'win') {
  engine.activate('oil');
  engine.activate('flint');
  if (shot === 'dialogue') {
    engine.activate('fisherman');
  } else if (shot === 'win') {
    engine.activate('door');
    endingEl.hidden = true; // keep the scene visible, lantern lit
  } else {
    engine.activate('fisherman');
  }
}
