// DealHawk hand-in program (Node 22, standard library only).
//
// The deal finder itself is the static site under app/: plain HTML, CSS and
// JavaScript files that a browser opens straight from disk, with no build
// step and no network calls. This program's only job is to hand that site
// in. It copies app/ and screenshots/ into the output directory and then
// asks the vendored make.fun frontend library to write dossier.json, the
// summary of the entry (screenshots, first-load files and source) that the
// scorer reads. vendor/makefun-frontend.ts stays exactly as the kit shipped
// it, because the scorer expects dossier.json to match its own copy byte
// for byte.
//
// Run it the way the kit describes, with MAKEFUN_OUTPUT_DIR standing in for
// the grader's /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoDir, 'app'), join(outputDir, 'app'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoDir, 'screenshots'))) {
  cpSync(join(repoDir, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

// The caps mirror the scorer's own gate: at most 4 screenshots of 256 KiB
// each, at most 993 files and 16 MiB under app/, and a text budget for the
// dossier's source section.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
