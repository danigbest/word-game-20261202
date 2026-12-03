// Anagram Avalanche — the entry program. It hands the game in: copies game/
// and screenshots/ from beside itself to the output directory and writes
// output dossier.json with buildDossier from ./vendor/makefun-game.ts.
// Two runs write byte-identical output. Node 22, standard library only.
import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

function emptyDir(dir: string): void {
  // Clear only the contents: the grader owns the output directory itself
  // (its parent is read-only), so deleting the directory fails (EACCES).
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function normalizeModes(dir: string): void {
  // The repo is mounted read-only (files 0444, directories 0555) and cpSync
  // keeps those modes; the grader requires output files 0644 and
  // directories 0755, so fix the whole copied tree, root included.
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) {
      normalizeModes(p);
    } else if (entry.isFile()) {
      chmodSync(p, 0o644);
    }
  }
  chmodSync(dir, 0o755);
}

function main(): void {
  emptyDir(outDir);

  const gameSrc = join(repoRoot, 'game');
  const shotsSrc = join(repoRoot, 'screenshots');
  if (!existsSync(gameSrc)) {
    console.error('main.ts: no game/ directory beside main.ts');
    process.exit(1);
  }
  if (!existsSync(shotsSrc)) {
    console.error('main.ts: no screenshots/ directory beside main.ts');
    process.exit(1);
  }
  cpSync(gameSrc, join(outDir, 'game'), { recursive: true });
  cpSync(shotsSrc, join(outDir, 'screenshots'), { recursive: true });
  normalizeModes(join(outDir, 'game'));
  normalizeModes(join(outDir, 'screenshots'));

  let dossier: Uint8Array;
  try {
    dossier = buildDossier(outDir, {
      text_max_bytes: 163840,
      screenshots: { max: 4, max_bytes: 262144 },
      game_max_files: 993,
      game_max_bytes: 50331648,
      game_path_max_bytes: 1000,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error('main.ts: dossier refused:');
    for (const line of message.split('\n')) console.error(`  ${line}`);
    process.exit(1);
  }
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  chmodSync(join(outDir, 'dossier.json'), 0o644);
  if (dossier.length === 0) {
    console.error('main.ts: dossier is empty, refusing to hand in');
    process.exit(1);
  }
  console.log(`main.ts: wrote ${outDir}/dossier.json (${dossier.length} bytes)`);
}

main();
