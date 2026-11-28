// DealSleuth — a Black Friday deal finder entry (Node 22, standard library
// only). The site lives in this directory's app/ folder: plain static files
// a browser opens at app/index.html (ES modules, CSS, no build step), its
// 21 deals held in app/deals.js, each checked at its store on 27 Nov 2026.
// This program hands the entry in: it copies app/ and screenshots/ from
// beside this file to the output folder and writes dossier.json with the
// vendored make.fun library. Leave vendor/makefun-frontend.ts as it is:
// the scorer requires dossier.json to be byte for byte what its own copy
// writes.
//
// Serve it locally to look at it first, e.g. `python3 -m http.server
// 8080 --directory app`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The grader runs this program twice and both runs must write the same
// bytes: nothing here embeds a time, a random value or the host, so the
// copy and the dossier are identical on every run.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
// World-readable, whatever the container's umask is, so the grader can
// always read the dossier it just asked for.
chmodSync(join(out, 'dossier.json'), 0o644);
