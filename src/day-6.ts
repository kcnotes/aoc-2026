import fs from 'node:fs';

const edges: Record<string, string[]> = {};

const data = fs.readFileSync('input/day-6.txt', 'utf8')
    .split('\n')
    .filter(Boolean)
    .map((d) => d.split('-'))
    .map(([from, tos]) => {
        tos?.split(',').forEach((to) => {
            edges[from!] = edges[from!] ? [...edges[from!]!, to] : [to];
            edges[to] = edges[to] ? [...edges[to], from!] : [from!];
        });
    });

    console.log(Object.keys(edges).length);
const size = Math.sqrt(Object.keys(edges).length);

// Using a first corner, generate a line (by relying on lookahead with 2 unseen edges, not 3)
// Then treat that as row 1
// Then, iterate through by lookaheading that row, for any unseen edge

const corners = Object.entries(edges).filter(([n, edges]) => edges.length === 2); 
const corner = corners[0]![0];

const grid: string[][] = [...Array(size)].map(e => Array(size));
grid[0]![0] = corner;
grid[0]![1] = edges[corner]![0]!;

const seen = [...grid?.[0]!];

// generate line
for (let i = 1; i < size - 1; i++) {
    const curr = grid[0]![i]!;
    const next = edges[curr]?.filter((next) => {
        return next != curr && edges[next]?.filter(n => !seen.includes(n) && n !== curr).length === 2
    });
    if (next?.length === 1) {
        grid[0]![i + 1] = next?.at(0)!;
        seen.push(next.at(0)!);
    } else {
        if (i === size - 2) {
            // find corner connected to curr
            grid[0][i + 1] = corners.find(([node, edges]) => edges.includes(curr))[0]
            seen.push(grid[0][i + 1]);
        }
    }
}

// Using the corners, start building the graph?

for (let i = 1; i < size; i++) {
    for (let j = 0; j < size; j++) {
        // find unseen edge connected to grid[i-1][j]
        const unseen = edges[grid[i-1][j]].find(e => !seen.includes(e));
        seen.push(unseen);
        grid[i][j] = unseen;
    }
}

console.log(grid[Math.floor(size/2)][Math.floor(size/2)])
// console.log(edges);

// part 2

const coordinates = {
    '1': [47, 30], // smallest Y
    '2': [29, 59], // smallest X, largest Y
    '3': [56, 35] // largest X
};

const gridLocation: Record<string, number[]> = {};

grid.forEach((row, i) => row.forEach((light, j) => {
    gridLocation[light] = [i, j];
}));

// my grid was already flipped and rotated correctly...
// only needs translation
// could probably loop through all possible grid formations (i.e. all possible coordinates of 1, 2, 3 to see which matched)

console.log({
    x: gridLocation['2026'][0] + coordinates['1'][0] - gridLocation['1'][0],
    y: gridLocation['2026'][1] + coordinates['1'][1] - gridLocation['1'][1]
});