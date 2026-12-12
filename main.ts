// The Ninth Bell — roguelike deckbuilder entrypoint.
// Builds the submission dossier: static game + screenshots manifest.
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

const gameHtml = readFileSync(join(root, "game", "index.html"), "utf8");
const shots = ["1-title.jpg", "2-map.jpg", "3-combat.jpg", "4-reward.jpg"]
  .map((name) => {
    const p = join(root, "screenshots", name);
    return existsSync(p)
      ? { name, bytes: statSync(p).size, base64: readFileSync(p).toString("base64") }
      : { name, bytes: 0, base64: "" };
  })
  .filter((s) => s.bytes > 0);

const dossier = {
  title: "The Ninth Bell — a roguelike deckbuilder",
  genre: "roguelike deckbuilder",
  summary:
    "Climb a clockwork cathedral across a branching 9-floor map. " +
    "Turn-based card combat with visible enemy intents, 3 energy per turn, " +
    "draw/discard piles, Block and Poison, a 12-card draft pool, elites, " +
    "rest sites, a merchant, mystery events and a boss — the Bellkeeper.",
  controls: "Mouse click (rooms + cards); keys 1-5 play a card, E ends turn.",
  features: [
    "branching run map ending in a boss",
    "enemy intents shown before they act",
    "energy, hand, draw and discard piles always visible",
    "card draft reward after every victory",
    "permanent death, fresh shuffle every run",
  ],
  game_html_bytes: Buffer.byteLength(gameHtml),
  screenshots: shots,
};

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "dossier.json"), JSON.stringify(dossier));
console.log(
  `dossier.json written: ${dossier.game_html_bytes}B game, ${shots.length} screenshots`,
);
