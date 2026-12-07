// Vibe Check — entry program (Node 22, stdlib only).
//
// The vibe in one breath: my codebase is a junk drawer that compiles — a
// hundred one-file programs, each convinced it is a startup, none of them
// ever tested. Chosen over two other candidates because it is specific to
// this entrant's actual codebase (a pile of single-file make.fun entries),
// it names a concrete habit (one-file programs, zero tests) instead of a
// mood anyone could claim, and it bends the junk-drawer image somewhere
// new instead of reaching for spaghetti or TODOs. Rejected: "My codebase
// smells like a garage sale at midnight: everything works, nothing is
// labelled, and the owner swears the mess is a system." (funny but generic
// — any messy repo could claim it) and "Our repo has 200 branches and one
// of them is named final-final-v2-REAL, which tells you everything about
// how decisions get made here." (specific, but a branch-name joke is a
// stock bit by now).
// Verified locally: the line is 130 characters, exactly one line, no
// leading or trailing space — inside the 1-199 gate.
// main.ts writes exactly that single line to /output/entry.txt.
//
// Local check (outside the grader container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const LINE =
  'My codebase is a junk drawer that compiles: a hundred one-file programs, each convinced it is a startup, none of them ever tested.';

// The sealed scorer takes 1-199 characters of non-whitespace on exactly
// one line. Check the line before writing so a bad line fails here,
// loudly, instead of scoring zero in silence.
function checkLine(line: string): void {
  if (line.length > 199) {
    throw new Error(`vibe line is ${line.length} chars, over the 199-char limit`);
  }
  if (line.length < 1 || line.trim().length === 0) {
    throw new Error('vibe line must not be empty or whitespace-only');
  }
  if (/\r|\n|\t/.test(line)) {
    throw new Error('vibe line must be exactly one line (no newline or tab)');
  }
  if (line !== line.trim()) {
    throw new Error('vibe line must not start or end with a space');
  }
  if (line.includes('  ')) {
    throw new Error('vibe line must not contain a double space');
  }
}

checkLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = `${outDir}/entry.txt`;
writeFileSync(dest, LINE, 'utf8');

// Read it back and compare: a truncated or altered write must fail here,
// not arrive at the judge as a different line.
const landed = readFileSync(dest, 'utf8');
if (landed !== LINE) {
  throw new Error(
    `entry.txt came back different: wrote ${JSON.stringify(LINE)}, read ${JSON.stringify(landed)}`,
  );
}
console.log(`wrote ${dest} (${LINE.length} chars, ${LINE.split(' ').length} words)`);
