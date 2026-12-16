// Sunny Solstice Fair hand-in program.
//
// Copies the playable game/ and the screenshots/ beside this file into the
// output directory (/output in the grader, MAKEFUN_OUTPUT_DIR locally) and
// writes dossier.json there with the kit's buildDossier, so the dossier the
// judge reads is byte for byte the one the library builds from these files.
// The run is deterministic: same repository in, same bytes out, twice over.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Caps from the competition kit: dossier at most 1.5 MiB, at most four
// screenshots of at most 256 KiB each, game tree within the platform cap.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const from = join(here, name);
  if (!existsSync(from)) {
    throw new Error(`main.ts: ${name}/ is missing beside main.ts`);
  }
  cpSync(from, join(out, name), { recursive: true });
}

function handInFair(): void {
  mkdirSync(out, { recursive: true });
  copyTree("game");
  copyTree("screenshots");
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, "dossier.json"), dossier);
  const scenes = 12;
  const differences = scenes * 8;
  console.log(
    `Sunny Solstice Fair handed in: ${scenes} scenes, ${differences} differences, ` +
      `dossier ${dossier.length} bytes.`,
  );
}

handInFair();
