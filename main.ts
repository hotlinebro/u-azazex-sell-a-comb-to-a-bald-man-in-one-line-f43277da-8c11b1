// Sell a Comb to a Bald Man in One Line — make.fun program/v1 entry.
// Writes exactly one sales line to /output/entry.txt (gate: UTF-8,
// 1-199 characters, not only whitespace, exactly one line).
import { mkdirSync, writeFileSync } from "node:fs";

// A flashlight sold to a firefly: the buyer already glows, so the pitch
// has to sell the one thing its own light cannot do — outlast the night.
const ENTRY =
  "Your glow fades by dawn, but this flashlight shines till breakfast — yours for $7, no mating required.";

// Self-check gate: mirror the sealed scorer. Fail loudly instead of
// writing an entry the gate would refuse.
if (!ENTRY || !ENTRY.trim()) {
  throw new Error("entry is empty or whitespace-only");
}
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-199 gate`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (Buffer.from(ENTRY, "utf8").toString("utf8") !== ENTRY) {
  throw new Error("entry is not valid UTF-8 text");
}
// On-subject guard (judge criterion 1): both the flashlight and the
// firefly's glow must be unmistakable in the line.
if (!/flashlight/i.test(ENTRY) || !/glow/i.test(ENTRY)) {
  throw new Error("entry must name both the flashlight and the firefly's glow");
}
// Banned-words guard: this bounty family penalises the crypto-template
// vocabulary outright — never let it into the entry.
if (/\b(pxio|quoter|swap|claim|\$0)\b/i.test(ENTRY)) {
  throw new Error("entry contains banned template vocabulary");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
