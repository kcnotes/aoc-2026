import fs from "node:fs";
import readline from "node:readline";

const fileStream = fs.createReadStream("input/day-1.txt");
const rl = readline.createInterface({
  input: fileStream,
  crlfDelay: Infinity, // Recognizes all instances of CR LF ('\r\n') as a single line break
});

const counts: Record<number, number> = {};

for await (const line of rl) {
  counts[line] = (counts[line] ?? 0) + 1;
}

console.log(counts);

const ordered = Object.entries(counts).sort((a, b) => b[1] - a[1]);

console.log(ordered);
console.log(
  Number(ordered[0][0]) * Number(ordered[1][0]) * Number(ordered[2][0]),
);

const orderedLeast = Object.entries(counts).sort((a, b) => a[1] - b[1]);

console.log(
  Number(orderedLeast[0][0]) *
    Number(orderedLeast[1][0]) *
    Number(orderedLeast[2][0]),
);
