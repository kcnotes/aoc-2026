// Get all permutations of buttons, including no-op button
// e.g. 0 0 0, 0 0 1, 0 1 0, ..., 0 0 2...
// i.e. 3 for loops
// then yolo

import fs from 'node:fs';
const data = fs.readFileSync('input/day-5.txt', 'utf8');

export type Instruction = {
    type: string,
    match: (input: string) => boolean,
    act: (curr: number, input: string) => number,
}
export const instructions: Instruction[] = [{
    type: 'push',
    match: (i) => !!i.match(/^\d+$/g),
    act: (c, i) => c * 10 + Number(i),
}, {
    type: 'mult',
    match: (i) => i.startsWith('*'),
    act: (c, i) => c * Number(i.substring(1)),
}, {
    type: 'div',
    match: (i) => i.startsWith('/'),
    act: (c, i) => Math.floor(c / Number(i.substring(1))),
}, {
    type: 'replace',
    match: (i) => i.includes('->'),
    act: (c, i) => {
        const input = i.split('->');
        return Number(c.toString().replaceAll(new RegExp(`${input[0]}`, 'ig'), input[1]!));
    }
}, {
    type: 'oct',
    match: (i) => i === 'oct',
    act: (c) => Number(c.toString(8))
}, {
    type: 'bksp',
    match: (i) => i === 'bksp',
    act: (c) => Number(c.toString().substring(0, c.toString().length - 1))
}, {
    type: 'noop',
    match: (i) => i === 'noop', // dont match
    act: (c) => c
}];


const buttons = [...data.matchAll(/\[(.*?)\]/g), [null, 'noop']].map(r => r[1])
    .map(val => ({
        ins: instructions.find((i) => i.match(val))!,
        val,
    }));

const values: Set<number> = new Set();

// buttons.forEach((b1) => {
//     buttons.forEach((b2) => {
//         buttons.forEach((b3) => {
//             let value = 0;
//             [b1, b2, b3].forEach((b) => {
//                 value = b?.ins?.act(value, b?.val);
//             });
//             if (!values.has(value)) {
//                 console.log(b1.val, b2.val, b3.val, '=', value);
//             }
//             values.add(value);
//         });
//     });
// });

// console.log([...values].filter(v => Boolean(v)).reduce((prev, curr) => prev + curr, 0));