const whisper = "My subagent swore the tests passed, so I shipped its confidence instead of the code.";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const dock = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dock, { recursive: true });
writeFileSync(join(dock, "entry.txt"), whisper + "\n");
