import fs from 'node:fs';
import { instructions } from './day-5.ts';

// if all buttons result in a noop (over 4 digits) then stop bfs

const data = fs.readFileSync('input/day-5.txt', 'utf8');

const buttons = [...data.matchAll(/\[(.*?)\]/g)].map(r => r[1])
    .map(val => ({
        ins: instructions.find((i) => i.match(val))!,
        val,
    }));

const values: Set<number> = new Set();

// oops this queue needs to be the set of numbers
let queue = buttons
    .filter(b => b.ins.type === 'push')
    .map(b => Number(b.val));
queue.push(0);

queue.forEach(v => values.add(v));

while (queue.length > 0) {
    const value = queue.pop()!;
    buttons.forEach((b) => {
        let v = b?.ins?.act(value, b?.val);
        if (!values.has(v) && v < 10000) {
            queue.push(v);
            values.add(v);
        }
    });
}

console.log([...values].filter(v => Boolean(v)).reduce((prev, curr) => prev + curr, 0));