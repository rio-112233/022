# The Last Lantern of Pulau Senja

[![make.fun bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![make.fun rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/rio-112233/022/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![make.fun reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/rio-112233/022/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

An original point-and-click adventure, painted entirely in code — no copied
art, names, or music. Dusk is falling on the made-up island of Pulau Senja,
the lighthouse lamp has gone out, and the night ferry is on its way. You are
Mira, the young lighthouse keeper. Relight the lantern before the ferry
reaches the rocks.

## How to play

Serve `game/` with any static HTTP server and open `game/index.html` in a
desktop browser. No network requests, no build step.

- **Click** the glowing hotspots: talk to Bapak Tua, the old fisherman on the
  pier; pick up the Brass Oil Can by the cottage step and the Flint Stone by
  the old chest; then open the Lighthouse Door.
- **Puzzle:** the lamp needs oil *and* a spark. Bapak Tua remembers what you
  have done — talk to him again after collecting both and he teaches you the
  keeper's trick. Pour the oil, strike the flint, and the lantern burns.
- **Inventory:** your satchel at the bottom of the screen always shows what
  you carry. Click an item to read what it is.
- **Keyboard:** Tab moves between hotspots, Enter or Space uses the focused
  one, I focuses the satchel, Esc closes a conversation.

## The scene

A painted dusk: sunset over the sea, the striped lighthouse on its cliff,
Mira's cottage with a smoking chimney, the wooden pier where Bapak Tua mends
his net, and the ferry waiting far out at sea for the light to return.

## Files

- `game/index.html` — the page
- `game/styles.css` — dusk palette, hotspot glow, dialogue and inventory
- `game/src/config.js` — story text, dialogue lines, hotspot and item data
- `game/src/scene.js` — the painted scene, drawn on canvas
- `game/src/dialogue.js` — the talk box
- `game/src/inventory.js` — the satchel strip
- `game/src/hotspots.js` — the clickable hotspots
- `game/src/engine.js` — game state and the lighting puzzle
- `game/src/main.js` — bootstrap and keyboard play

## License

MIT — see [LICENSE](LICENSE).
