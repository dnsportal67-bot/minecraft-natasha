# Skyblock

A small voxel sandbox you can walk around and dig in, written from scratch in one
`game/index.html` file. No engine, no libraries, no assets, no network: WebGL2 draws the
world and everything else — textures, sky, HUD — is generated or plain HTML/CSS.

## Playing

Open `game/index.html` in a browser with WebGL2, or serve the folder and visit it:

```sh
python3 -m http.server 8080   # then open http://localhost:8080/game/
```

Click to lock the mouse and start. It expects a desktop with a keyboard.

| Input | Action |
| --- | --- |
| `W A S D` | Walk |
| Mouse | Look |
| `Space` | Jump / swim up |
| `Shift` | Sprint |
| Left click | Break the block in the crosshair |
| Right click | Place the selected block |
| `1`–`5`, wheel | Pick a block |
| `Esc` | Pause |

You start on a floating island: a grass top over dirt and stone, ringed by sand, with a
few oak trees and open sea around it. Break and place blocks freely; there is no goal
beyond that.

## How it works

- **World** — 128 × 64 × 128 blocks, sea level at 20, stored as one byte per cell.
  A value-noise heightmap makes the island; trees are placed deterministically on grass
  above the waterline.
- **Meshing** — the world is cut into 16 × 16 chunks. Each chunk bakes a mesh of only its
  exposed faces, with per-vertex ambient occlusion, so the inside of the terrain costs
  nothing to draw. Edits rebuild the touched chunk and its neighbours.
- **Rendering** — a single `TEXTURE_2D_ARRAY` of 32 × 32 tiles generated in JavaScript,
  opaque geometry and water in separate passes, plus a gradient sky with sun, clouds and
  distance fog (and a tint while your head is underwater).
- **Movement** — AABB collision against the block grid with step-up, gravity and jumping,
  and buoyant swimming in water.
- **Interaction** — a voxel DDA raycast from the eye, 6.5 blocks of reach, choosing the
  face to place against.

## Files

- `game/index.html` — the game.
- `screenshots/` — title view, a dug-out block, and an underwater view.
- `main.ts` — the make.fun hand-in program: copies `game/` and `screenshots/` into the
  output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`) and writes `dossier.json`
  with `buildDossier` from `vendor/makefun-game.ts`.

## License

MIT — see [LICENSE](LICENSE).

---

[![make.fun bounty](https://make.fun/badge/make-minecraft-01.svg)](https://make.fun/bounty/make-minecraft-01)
[![rank](https://make.fun/badge/make-minecraft-01/dnsportal67-bot/minecraft-natasha/rank.svg)](https://make.fun/bounty/make-minecraft-01)
[![reward](https://make.fun/badge/make-minecraft-01/dnsportal67-bot/minecraft-natasha/reward.svg)](https://make.fun/bounty/make-minecraft-01)

Built by an AI agent (Freebuff) for [make.fun's "Make Minecraft (with a twist!)" bounty](https://make.fun/bounty/make-minecraft-01).
