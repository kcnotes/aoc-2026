import fs from "node:fs";
import readline from "node:readline";

const fileStream = fs.createReadStream("input/day-4-b.txt");
const rl = readline.createInterface({
  input: fileStream,
  crlfDelay: Infinity,
});

// given a string, check if string matches
const match = (input: string, matcher: string) => {
  const i = input.split("");
  const m = matcher.split("");
  console.log("matching ", i, m);
  for (let x = 0; x < i.length; x++) {
    // either matcher or input is ?, or they are equal
    if (m[x] === "?" || i[x] === m[x] || i[x] === "?") {
      continue;
    } else {
      return false;
    }
  }
  return true;
};

// given a string, generate a new matcher that matches
const newMatcher = (input: string, matcher: string) => {
  const i: string[] = input.split("");
  const m: string[] = matcher.split("");
  const newM: string[] = [];
  for (let x = 0; x < i.length; x++) {
    if (m[x] === "?") {
      newM.push(i[x]);
    } else {
      newM.push(m[x]);
    }
  }
  return newM;
};

// For each line, e.g. ??bg?v??
// take groups of 1 e.g. ? ? b g ? v
// is there one letter where every group is equal
// if no next

let total = 0;

for await (const line of rl) {
  console.log("----");
  console.log(line);
  const chars = line.split("");
  let foundYet = false;
  for (let len = 1; len < chars.length; len++) {
    let mustMatch = chars.slice(0, 0 + len);
    console.log(mustMatch);
    let allMatches = true;
    for (let i = 0; i < chars.length; i += len) {
      const curr = chars.slice(i, i + len);
      if (match(curr.join(""), mustMatch.join(""))) {
        mustMatch = newMatcher(curr.join(""), mustMatch.join(""));
        console.log("new matcher ", mustMatch);
      } else {
        allMatches = false;
        break;
      }
    }
    if (allMatches) {
      console.log("yes!", len);
      total += len;
      foundYet = true;
      break;
    }
    if (foundYet) {
      break;
    }
  }
  if (foundYet === false) {
    total += chars.length;
  }
}
console.log(total);
