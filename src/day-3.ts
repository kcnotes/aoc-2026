import fs from "node:fs";
import readline from "node:readline";

const fileStream = fs.createReadStream("input/day-3.txt");
const rl = readline.createInterface({
  input: fileStream,
  crlfDelay: Infinity, // Recognizes all instances of CR LF ('\r\n') as a single line break
});

const grid: string[][] = [];

for await (const line of rl) {
  grid.push(line.split(""));
}

const cols = grid.length;
const rows = grid[0]?.length!;

let count = 0;

console.log(`${cols} cols, ${rows} rows`);

for (let i = 0; i < cols; i++) {
  for (let j = 0; j < rows; j++) {
    if (grid[i]![j] === "#") {
      for (let k = 1; k < rows; k++) {
        for (let m = 0; m < k; m++) {
          //   console.log(`for ${i}, ${j}, ${k}, ${m}`);
          const trRight = k - m;
          const trDown = m;
          const brRight = trRight - trDown;
          const brDown = trDown + trRight;
          const blRight = brRight - trRight;
          const blDown = brDown - trDown;
          if (i + trDown >= cols || j + trRight >= rows) {
            continue;
          }
          if (i + brDown >= cols || j + brRight >= rows) {
            continue;
          }
          if (i + blDown >= cols || j + blRight >= rows) {
            continue;
          }
          if (
            grid[i + trDown][j + trRight] === "#" &&
            grid[i + brDown][j + brRight] === "#" &&
            grid[i + blDown][j + blRight] === "#"
          ) {
            // console.log(`tree grid at ${i} ${j}, size ${k}`);
            count++;
          }
        }
      }
    } else {
    }
  }
}

console.log(count);
