import { mkdirSync, writeFileSync } from "node:fs";

const line = "Yesterday I held a whole paycheck; today I'm three coins and a 1:17 AM receipt for shoes Past Me swore were an investment.";
const sentenceEndings = line.match(/[.!?](?:\s|$)/g) ?? [];

if (line.length > 140 || sentenceEndings.length !== 1 || line.includes("://")) {
  throw new Error("Entry must be one sentence of at most 140 characters with no link.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
