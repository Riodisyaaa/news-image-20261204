// news-image-20261204 entry (Node 22, standard library only).
// The image is entry.png beside this file; the program copies it to the
// output directory the grader provides, so both runs write identical bytes.
// entry.png is a whole PNG, 1024x1024 pixels and under 1 MiB, within the
// gate's limits for this bounty.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));
