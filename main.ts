// Turbo Kart Grand Prix — entry for the make.fun bounty
// "Make the best kart racer game".
//
// The game itself is a single self-contained static HTML file
// (index.html, mirrored at game/index.html) with inline CSS/JS and
// canvas rendering. It loads nothing over the network: no external
// scripts, images, fonts, sounds, or libraries.
//
// How to play: open index.html in a desktop browser (Chrome).
// Enter/click to start, arrow keys or WASD to drive, SPACE for nitro,
// P pause, R restart, M mute. Race 3 laps against 7 AI rivals.

export const entry = {
  title: "Turbo Kart Grand Prix",
  bounty: "Make the best kart racer game",
  entryFile: "index.html",
  gameFolder: "game/index.html",
  networkAssets: false,
} as const;

export default entry;
