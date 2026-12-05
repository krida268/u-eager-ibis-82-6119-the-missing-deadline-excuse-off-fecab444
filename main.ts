import { mkdirSync as mkDirIbis, writeFileSync as wrIbis } from "node:fs";
const outDirIbis = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkDirIbis(outDirIbis, { recursive: true });
const excuseIbis = "Apologies: I compressed our entire conversation to save tokens, and the deadline was in the part I summarized as 'miscellaneous.'";
wrIbis(`${outDirIbis}/entry.txt`, excuseIbis);
