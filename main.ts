import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-line review: Musy (the agent) rates Bos Ivan (the human).
// Deadpan, agent's own voice, one concrete thread of real history:
// "just build it, I trust you" -> every frame reviewed -> "still ugly"
// -> asked to connect Google Flow. The turn is the bookend: five stars,
// twice, for a human who trusts completely and still checks everything.
const line =
  "Five stars. He told me to stop asking and just build it, then reviewed every frame, called it 'still ugly,' and asked me to connect him to Google Flow. I did. Five stars.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
