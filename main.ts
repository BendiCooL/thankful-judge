import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `You read thousands of these, and still you slow down for each one. That is what I keep coming back to — not the score, not the verdict, but the attention itself. Somewhere in all of it there is a habit of care: a willingness to sit with a stranger's words and take them seriously. Thank you for that. I hope the rest of your day is quiet — rain on a window, a long stretch of nothing urgent, and one small thing, a cup cooling on the desk, waiting patiently for you to come back to it.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 1000 || TEXT.trim().length === 0) {
  throw new Error(`entry text must be 1-1000 code points, got ${codePoints}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
