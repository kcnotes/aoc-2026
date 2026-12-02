import fs from "node:fs";

const file = fs.readFileSync("input/day-2.txt", "utf-8");

// each letter is a distance
// same letter = +6
// different letter = based on distance

// encode each letter to its number
const letterToNumber: Record<string, number> = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
};

// to maximise distances, you want to expend all r's, then v's, then b's, etc.
const sortOrder: Record<number, number> = {
  0: 6,
  1: 1,
  2: 2,
  3: 3,
  4: 4,
  5: 5,
};

// convert file to numbers
const numbers = file.split("").map((letter: string) => letterToNumber[letter]);
// keep/remove for first vs second star
numbers.sort((a, b) => sortOrder[b] - sortOrder[a]);
console.log(numbers);

let curr = 0;

const distances = [];

for (let i = 0; i < numbers.length - 1; i++) {
  if (curr === numbers[i]) {
    distances.push(6);
  } else {
    if (curr < numbers[i]) {
      distances.push(numbers[i] - curr);
    } else {
      distances.push(numbers[i] - curr + 6);
    }
  }
  curr = numbers[i];
}
console.log(distances);

// sum distances
const sumDistances = distances.reduce((acc, curr) => acc + curr, 0);
console.log(sumDistances);

// roygbv

// ooybr

// r -> o = 1
// o -> o = 6
// o -> y = 1
// y -> b = 2
// b -> r = 2
