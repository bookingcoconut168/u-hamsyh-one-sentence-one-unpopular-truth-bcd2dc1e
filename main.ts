import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "Most people don't want advice, they want an audience that nods while they keep doing exactly what they were already doing.";

// Gate: entry must be 1-200 chars, a single sentence.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().split(/[.!?]/).filter(Boolean).length !== 1) {
  throw new Error(`entry violates gate: ${ENTRY.length} chars`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
