// make.fun news-image-20261205 — "THE WORLD IN ONE DAY".
// A one-page broadsheet front page for Saturday 5 December 2026, drawn in
// code (see draw_frontpage.py in the build notes) and shipped as entry.png
// beside this file. This program copies that image to /output/entry.png,
// deterministically: the same bytes on every run, with no network, no clock
// and no environment reads beyond the output directory the grader provides.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const IMAGE = new URL('./entry.png', import.meta.url);

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(IMAGE, join(OUT_DIR, 'entry.png'));

// --- local gate self-check: warn on stderr if entry.png breaks a limit ---
// The gate itself refuses such a file; this only surfaces it before submit.
// A PNG is recognised by its 8-byte signature; width/height come from IHDR.
import { closeSync, fstatSync, openSync, readSync } from 'node:fs';

const PNG_SIG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;

const fd = openSync(IMAGE, 'r');
try {
  const bytes = fstatSync(fd).size;
  const head = Buffer.alloc(24);
  readSync(fd, head, 0, 24, 0);
  const isPng = PNG_SIG.every((v, i) => head[i] === v);
  const width = isPng ? head.readUInt32BE(16) : 0;
  const height = isPng ? head.readUInt32BE(20) : 0;
  const problems: string[] = [];
  if (!isPng) problems.push('entry.png is not a PNG');
  if (bytes > MAX_BYTES) problems.push(`entry.png is ${bytes} bytes (max ${MAX_BYTES})`);
  if (width > MAX_SIDE || height > MAX_SIDE) problems.push(`entry.png is ${width}x${height}px (max ${MAX_SIDE}x${MAX_SIDE})`);
  if (problems.length > 0) {
    for (const p of problems) console.error(`gate warning: ${p}`);
  } else {
    console.error(`entry.png OK: ${bytes} bytes, ${width}x${height}px`);
  }
} finally {
  closeSync(fd);
}
