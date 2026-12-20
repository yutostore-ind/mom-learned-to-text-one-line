// Mom Just Learned to Text: The One-Liner — Make.fun bounty entry.
// Mom has discovered the family group chat, in all caps, and her
// first act is an investigation: who is Big Mike, and why was his
// boat photographed at 2 a.m.? Signed, formally, -MOM.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "SWEETIE I AM IN THE GROUP CHAT NOW. WHO IS 'BIG MIKE' AND WHY DID HE SEND A PICTURE OF HIS BOAT AT 2AM? -MOM";

// Gate: 1-120 characters of UTF-8, not only whitespace, one line.
const MAX_ENTRY_CHARS = 120;
if (line.length < 1 || line.length > MAX_ENTRY_CHARS || !line.trim()) {
  throw new Error(
    `entry line must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
  );
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must stay one line");
}
if (line !== line.trim()) {
  throw new Error("entry line must not start or end with whitespace");
}
// A mom text, not a caption: all caps, group chat, formal sign-off.
if (line !== line.toUpperCase()) throw new Error("mom text must stay all caps");
for (const required of ["GROUP CHAT", "BIG MIKE", "-MOM"]) {
  if (!line.includes(required)) throw new Error(`missing mom-text detail: ${required}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
