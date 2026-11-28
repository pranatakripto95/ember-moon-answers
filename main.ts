import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

// The Moon, finally answering back — deadpan, after four billion years
// of wishes nobody ever returned.
const ENTRY =
  "Four billion years of wishes, and nobody ever wished me a happy birthday.";

if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) throw new Error("entry is only whitespace");
if (Buffer.byteLength(ENTRY, "utf8") > 240) {
  throw new Error("entry exceeds 240 bytes");
}

const outPath = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Read-back self-check: what was written must be exactly what we meant,
// 1-240 characters, and not only whitespace.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
if (back.length < 1 || back.length > 240) {
  throw new Error(`entry length ${back.length} out of range 1-240`);
}
if (back.trim().length === 0) throw new Error("entry is only whitespace");
console.log(`Wrote ${back.length} chars to ${outPath}`);
