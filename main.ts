import { mkdirSync, writeFileSync } from "node:fs";

const line = "Running late: my cat is asleep on both warm shoes, staring like a tiny landlord who just raised the rent and rejects all tuna-based bribes.";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {}
console.log(line);
