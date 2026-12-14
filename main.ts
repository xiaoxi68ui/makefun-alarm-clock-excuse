// Alarm Clock Excuse — make.fun entry program.
// Node 22, standard library only. Writes the alarm clock's one-line
// excuse to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt in
// the grader). The excuse: it rang three times on the snooze grid,
// got slept through every time, and concluded both of them were
// calling in sick.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'I rang at 7:00, 7:09, and 7:18; you slept through all three, ' +
  'so I assumed we were both calling in sick and clocked out.';

// Gate guard, checked before writing: 1-200 characters, one line,
// not only white space — exactly what the sealed scorer accepts.
// The brief also asks for ONE line in the clock's own voice, so
// guard that too: a single sentence-ending mark at the very end
// and no padding spaces a judge would have to trim away.
const chars = [...line].length;
const sentenceEnds = [...line].filter((c) => '.!?'.includes(c)).length;
if (
  chars < 1 ||
  chars > 200 ||
  line.includes('\n') ||
  line.trim() === '' ||
  line !== line.trim() ||
  sentenceEnds !== 1 ||
  !line.endsWith('.')
) {
  throw new Error(
    `entry must be one sentence of 1-200 chars on one line, ` +
      `got ${chars} chars, ${sentenceEnds} sentence ends`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, 'entry.txt');
writeFileSync(outFile, line + '\n', 'utf8');

const written = readFileSync(outFile, 'utf8');
if (written !== line + '\n') {
  throw new Error('entry.txt verification failed after write');
}
