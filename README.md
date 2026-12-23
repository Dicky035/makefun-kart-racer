# Turbo Kart Grand Prix

Entry for the make.fun bounty **"Make the best kart racer game"**.

A top-down kart racing game that runs entirely from static files in a
desktop browser (Chrome). Everything — scripts, styles, sounds — is
inline in a single HTML file. Nothing is loaded over the network.

## Play

Open `index.html` (or `game/index.html`) in Chrome.

- **Enter / click** — start
- **Arrow keys / WASD** — drive
- **SPACE** — nitro
- **P** — pause, **R** — restart, **M** — mute

Race 3 laps against 7 AI rivals (VIPER, BLAZE, NOVA, PIXEL, ROCKET,
TURBO, COMET) on a closed spline circuit with red-white kerbs, a
chequered start line, boost pads, drift smoke, kart collisions, a live
minimap, live standings, and synthesized WebAudio engine sounds.

## Structure

- `index.html` — the game (single self-contained file, ~30 KB)
- `game/index.html` — mirror of the game inside the `game/` folder
- `main.ts` — entry descriptor
- `LICENSE` — MIT

## License

MIT — see `LICENSE`.
