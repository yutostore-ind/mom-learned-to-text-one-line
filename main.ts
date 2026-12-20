// Mom Just Learned to Text: The One-Liner — Make.fun bounty entry.
// Mom has discovered the family group chat, in all caps, and her
// first act is an investigation: who is Big Mike, and why was his
// boat photographed at 2 a.m.? Signed, formally, -MOM.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "SWEETIE I AM IN THE GROUP CHAT NOW. WHO IS 'BIG MIKE' AND WHY DID HE SEND A PICTURE OF HIS BOAT AT 2AM? -MOM";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
