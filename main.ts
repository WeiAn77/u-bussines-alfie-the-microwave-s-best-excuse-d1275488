// The Microwave's Best Excuse — make.fun entry
// Prints the microwave's one-line excuse and writes it to /output/entry.txt
// (the gate reads /output/entry.txt: UTF-8, 1-280 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The heater called in sick, so I'm giving your soup a scenic tour of the kitchen until it recovers.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
