// engine.js — the game itself: state, the puzzle rules, and what each
// hotspot does. The puzzle is small and story-driven: talk to Bapak Tua,
// collect the oil and the flint, then light the lantern at the door.

import {
  DIALOGUE, ENDING_LINE, OBJECTIVE_START, OBJECTIVE_OIL, OBJECTIVE_FLINT,
  OBJECTIVE_READY, OBJECTIVE_WON, TOASTS,
} from './config.js';

export function createEngine(deps) {
  const { dialogue, inventory, hotspots, paint, toast, setObjective, showEnding } = deps;
  const state = {
    talked: false,
    lit: false,
    has(id) { return inventory.has(id); },
  };

  function refreshObjective() {
    if (state.lit) setObjective(OBJECTIVE_WON);
    else if (inventory.has('oil') && inventory.has('flint')) setObjective(OBJECTIVE_READY);
    else if (inventory.has('oil')) setObjective(OBJECTIVE_OIL);
    else if (inventory.has('flint')) setObjective(OBJECTIVE_FLINT);
    else setObjective(OBJECTIVE_START);
  }

  function repaint() { paint(state); }

  function takeItem(id) {
    inventory.add(id);
    hotspots.setVisible(id, false);
    toast(TOASTS[id === 'oil' ? 'tookOil' : 'tookFlint']);
    refreshObjective();
    repaint();
  }

  function talkToFisherman() {
    let lines;
    if (state.lit) lines = DIALOGUE.fishermanAfterWin;
    else if (inventory.has('oil') && inventory.has('flint')) lines = DIALOGUE.fishermanLater;
    else lines = DIALOGUE.fishermanFirst;
    state.talked = true;
    dialogue.open(lines, () => hotspots.focusFirst());
  }

  function openChest() {
    dialogue.open(state.talked ? DIALOGUE.chestAfterTalk : DIALOGUE.chestLocked, () => hotspots.focusFirst());
  }

  function tryDoor() {
    if (state.lit) { toast('The lantern is already burning. The ferry is safe.'); return; }
    const hasOil = inventory.has('oil');
    const hasFlint = inventory.has('flint');
    if (hasOil && hasFlint) {
      state.lit = true;
      hotspots.setVisible('door', false);
      toast(TOASTS.lit);
      repaint();
      refreshObjective();
      showEnding(ENDING_LINE);
      return;
    }
    dialogue.open(
      hasOil || hasFlint ? DIALOGUE.doorOneItem : DIALOGUE.doorNoItems,
      () => hotspots.focusFirst(),
    );
  }

  function activate(id) {
    if (state.lit && id !== 'fisherman') return;
    if (dialogue.isOpen()) return;
    switch (id) {
      case 'fisherman': talkToFisherman(); break;
      case 'oil': takeItem('oil'); break;
      case 'flint': takeItem('flint'); break;
      case 'chest': openChest(); break;
      case 'door': tryDoor(); break;
      default: break;
    }
  }

  function reset() {
    state.talked = false;
    state.lit = false;
    // A fresh game needs a fresh page state; the Play again button reloads.
  }

  refreshObjective();
  return { activate, state, reset };
}
