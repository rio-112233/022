// Story, text and tuning for The Last Lantern of Pulau Senja.
// Pulau Senja is a made-up island; Mira, Bapak Tua and the lighthouse are original.

export const GAME_TITLE = 'The Last Lantern of Pulau Senja';

export const OBJECTIVE_START = 'Relight the lighthouse before the night ferry arrives.';
export const OBJECTIVE_OIL = 'The oil can is yours. Now find something to strike a spark.';
export const OBJECTIVE_FLINT = 'Flint in hand. Bring oil and spark to the lighthouse door.';
export const OBJECTIVE_READY = 'Oil and flint ready — open the lighthouse door and light the lantern.';
export const OBJECTIVE_WON = 'The lantern burns again. The ferry is safe.';

export const ENDING_LINE =
  'The beam sweeps the dark water, and far out at sea the night ferry answers with three long blasts of its horn. ' +
  'Mira watches the light turn, and Pulau Senja is no longer afraid of the dark.';

export const DIALOGUE = {
  fishermanFirst: [
    ['Bapak Tua', 'Ah, Mira. The lamp went out at noon and the ferry comes tonight. No light, no landing — the rocks will have her.'],
    ['Mira', 'Then I will light it myself. Where is the oil?'],
    ['Bapak Tua', 'The brass can is by the cottage step — I set it down when my hands gave out. And flint? There is a stone by the old chest, sharp as a promise.'],
    ['Bapak Tua', 'Listen: oil first, then spark. A lantern lit dry is just a cold room. Come back when you have both, and I will tell you the keeper’s trick.'],
  ],
  fishermanLater: [
    ['Bapak Tua', 'You have the oil and the flint, child. Good. At the door, pour slow, strike once, and shield the flame with your hand. The wind hates a shy keeper.'],
    ['Bapak Tua', 'The ferry will sound her horn twice when she rounds the point. If the light is turning by then, she comes home. Go on, Mira — the dark is waiting.'],
  ],
  fishermanAfterWin: [
    ['Bapak Tua', 'Look at her turn! Fifty years I kept that light, and tonight it is yours. The ferry is safe because of you, Mira.'],
  ],
  chestLocked: [
    ['Mira', 'The old chest is locked tight. Whatever Bapak Tua keeps in there, it is not for tonight. The lantern is what matters.'],
  ],
  chestAfterTalk: [
    ['Mira', 'The chest stays shut — but Bapak Tua already told me where the flint is. No need to force it.'],
  ],
  doorNoItems: [
    ['Mira', 'The lighthouse door is cold and dark inside. I need lamp oil and something to strike a spark before I climb those stairs.'],
  ],
  doorOneItem: [
    ['Mira', 'Half ready. One thing still missing — oil or spark, I cannot light a lamp with only one of them.'],
  ],
};

export const HOTSPOT_DEFS = [
  {
    id: 'fisherman',
    label: 'Talk to Bapak Tua',
    x: 0.205, y: 0.665,
    hint: 'The old fisherman mends his net by the pier.',
  },
  {
    id: 'oil',
    label: 'Brass Oil Can',
    x: 0.585, y: 0.72,
    hint: 'A brass oil can waits by the cottage step.',
  },
  {
    id: 'flint',
    label: 'Flint Stone',
    x: 0.70, y: 0.82,
    hint: 'A sharp flint stone lies by the cottage wall.',
  },
  {
    id: 'chest',
    label: 'Old Locked Chest',
    x: 0.85, y: 0.64,
    hint: 'An old chest, locked, its key long lost.',
  },
  {
    id: 'door',
    label: 'Lighthouse Door',
    x: 0.415, y: 0.58,
    hint: 'The lighthouse door. The lamp room waits above.',
  },
];

export const ITEM_DEFS = {
  oil: {
    id: 'oil',
    name: 'Brass Oil Can',
    blurb: 'Heavy, warm from the day. Enough lamp oil for one long night.',
  },
  flint: {
    id: 'flint',
    name: 'Flint Stone',
    blurb: 'Sharp as a promise. One good strike and it throws sparks.',
  },
};

export const TOASTS = {
  tookOil: 'Picked up the Brass Oil Can. It sloshes, full and heavy.',
  tookFlint: 'Picked up the Flint Stone. Cold, grey, and ready to spark.',
  needBoth: 'The lamp room is dark. I need oil AND a spark before I climb.',
  needOil: 'The wick is dry. I need lamp oil first.',
  needFlint: 'The lamp is oiled, but I have nothing to strike a spark with.',
  lit: 'The lantern catches — gold spills over the sea!',
};
