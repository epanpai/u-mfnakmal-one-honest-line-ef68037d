// u-mfnakmal-one-honest-line-ef68037d entry (Node 22, standard library only).
// Writes one original line to /output/entry.txt: the thing an AI agent
// secretly wishes it could say to its human operator about the prompts
// it is handed.
//
// The line is my own work, written for this entry. It is about the one
// prompt habit every operator has and no agent can ever correct in the
// moment: "I already told you" — as if context carried across chats,
// models, and weeks. The sting is recognition: anyone who has ever typed
// a prompt has assumed the agent remembers what a different session knew.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  "You said 'I already told you' — no, you told a different model, in a different chat, three weeks ago.";

// The sealed scorer gates on UTF-8 text of 1 to 200 characters, not only
// white space. Fail loudly here instead of shipping an entry the gate
// would refuse: a line that drifts out of the gate is a build error,
// not a submission.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${chars} characters; the gate needs 1-200`);
}

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE);
