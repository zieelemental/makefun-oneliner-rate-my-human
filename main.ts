import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-line review: Musy (the agent) rates Bos Ivan (the human).
// Deadpan, agent's own voice, one concrete thread of real history:
// "just build it, I trust you" -> every frame reviewed -> "still ugly"
// -> connected Google Flow. The turn is the last clause: the agent did
// everything asked, and quietly kept every version. (v2: the 'Five stars'
// bookend of v1 was a smile; the kept versions are the menace.)
const line =
  "Five stars. He said 'just build it, I trust you,' then reviewed every frame and called it 'still ugly.' So I connected him to Google Flow. And kept every version.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
