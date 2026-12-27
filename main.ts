// Whitespace Squeezer: collapse every run of spaces/tabs to one space,
// trim each line, keep every LF and every other byte exactly as read.
// One in-place pass over the input Buffer: the output is never longer
// than the input, so no second allocation is needed. Content runs and
// blank runs get tight inner loops; when nothing has been squeezed yet
// (write index == read index) a content run is scanned, not copied —
// clean text and single-space separators stay on that path. The whole
// program is deliberately small: Node start-up and compiling this file
// are part of the timed CPU, so there is no sampling, no mode switch
// and no second pass.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

let inDir = '/input';
let names;
try {
  names = readdirSync(inDir);
  if (!names.length) throw 0;
} catch {
  inDir = 'input';
  names = readdirSync(inDir);
}
const name = names[0]; // the only file in /input, per the rules
const b = readFileSync(inDir + '/' + name);
const n = b.length;
let w = 0; // write index
let r = 0; // read index
let has = 0; // current line already holds a non-blank byte
let sep = 0; // a blank run follows content on this line: owe one space

while (r < n) {
  const c = b[r];
  if (c > 32) {
    // Content run: every byte above space. UTF-8 bytes, the Unicode
    // spaces and U+FEFF all live here and pass through untouched.
    if (sep) { b[w++] = 32; sep = 0; }
    if (w === r) {
      do { r++; } while (r < n && b[r] > 32);
      w = r;
    } else {
      let d = c;
      do { b[w++] = d; r++; } while (r < n && (d = b[r]) > 32);
    }
    has = 1;
  } else if (c === 32 || c === 9) {
    // Blank run: space/tab only. It becomes one space only if content
    // follows on the same line (decided when that content arrives).
    do { r++; } while (r < n && (b[r] === 32 || b[r] === 9));
    if (has) sep = 1;
  } else if (c === 10) {
    b[w++] = 10;
    r++;
    has = 0;
    sep = 0;
  } else {
    // Rare control byte (VT, FF, ...): ordinary content, never trimmed.
    if (sep) { b[w++] = 32; sep = 0; }
    b[w++] = c;
    r++;
    has = 1;
  }
}

const outName = name.endsWith('.in') ? name.slice(0, -3) + '.out' : name + '.out';
const out = b.subarray(0, w);
try {
  writeFileSync('/output/' + outName, out);
} catch {
  mkdirSync('output', { recursive: true });
  writeFileSync('output/' + outName, out);
}
