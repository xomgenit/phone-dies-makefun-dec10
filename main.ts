import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "At 1%, my phone gives me just enough time to type 'almost there'—the last lie either of us will tell.";

if (line.length < 1 || line.length > 140) {
  throw new Error("entry outside the 1-140 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, { encoding: "utf8", mode: 0o644 });
