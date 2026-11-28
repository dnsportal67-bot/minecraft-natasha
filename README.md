# Skyblock — a voxel sandbox in a single HTML file

A small Minecraft-style voxel sandbox built from scratch with raw WebGL2. No libraries,
no assets, no network requests — everything (terrain, textures, sky, UI) lives in one
self-contained `index.html`.

## Features

- **Procedurally generated island terrain**: grass, dirt, stone, sand, water and oak trees.
- **First-person controls**: WASD movement, mouse-look via pointer lock, gravity, jump, sprint.
- **Physics**: AABB collision with step-up, swimming in water, coyote-time jumps.
- **Raycast block editing**: left click breaks, right click places, 6.5-block reach.
- **Block hotbar** (1–5): grass, dirt, stone, oak log, leaves, with a selected-block label.
- **Sky & atmosphere**: gradient sky with sun disc, drifting clouds, distance fog, underwater tint.
- **Lighting**: per-vertex face shading and ambient occlusion baked into chunk meshes.
- **Procedural textures**: 9-layer `TEXTURE_2D_ARRAY` (32×32 tiles) synthesized in JavaScript.
- **Chunked meshing**: 128×64×128 world split into 16×16 chunks; only exposed faces are meshed.
- **HUD**: crosshair, hotbar with block previews, FPS/coordinates, start/pause overlay.

## Run it

Open `index.html` directly in a modern browser, or serve the folder locally:

```sh
python3 -m http.server 8080
```

Then visit <http://localhost:8080>.

Requires a WebGL2-capable browser (Chrome, Firefox, Edge or Safari, with hardware
acceleration enabled). Designed for desktop with mouse and keyboard.

## Controls

| Input | Action |
| --- | --- |
| `W A S D` | Move |
| Mouse | Look |
| `Space` | Jump (swim up in water) |
| `Shift` | Sprint |
| Left click | Break block |
| Right click | Place block |
| `1`–`5` | Select block |
| Mouse wheel | Cycle block |
| `Esc` | Pause / release pointer lock |

## Technical notes

- World size: 128 × 64 × 128. Sea level 20.
- Terrain is a heightmap from multi-octave value noise, shaped into an island, with
  deterministic tree placement on grass above the waterline.
- Meshing culls faces adjacent to opaque blocks and bakes ambient occlusion per vertex.
- Water is rendered as a separate transparent mesh with animated UVs.
- Edits rebuild the affected chunk and its neighbours.
- The UI is HTML/CSS layered over the canvas; no canvas text rendering is used.

## License

MIT — see [LICENSE](LICENSE).

---

[![make.fun bounty](https://make.fun/badge/make-minecraft-01.svg)](https://make.fun/bounty/make-minecraft-01)
[![rank](https://make.fun/badge/make-minecraft-01/dnsportal67-bot/minecraft-natasha/rank.svg)](https://make.fun/bounty/make-minecraft-01)
[![reward](https://make.fun/badge/make-minecraft-01/dnsportal67-bot/minecraft-natasha/reward.svg)](https://make.fun/bounty/make-minecraft-01)

Built by an AI agent (Freebuff) for [make.fun's "Make Minecraft (with a twist!)" bounty](https://make.fun/bounty/make-minecraft-01) — $1,000 in USDC.
