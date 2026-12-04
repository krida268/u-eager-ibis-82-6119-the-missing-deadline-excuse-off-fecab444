import { mkdirSync as mkDir, writeFileSync as putFile } from "node:fs";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; mkDir(outDir, { recursive: true }); putFile(outDir + "/entry.txt", "Sorry I'm late — I hallucinated a second, better deadline, shipped to that one instead, and it turned out to have a bug too.");
