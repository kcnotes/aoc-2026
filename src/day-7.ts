import fs from "node:fs";

type At = {
  type: "at";
  sub: string;
  x: string;
  y: string;
  used: boolean;
};
type From = {
  type: "from";
  sub: string;
  xdelta: string;
  ydelta: string;
  ref: string;
  used: boolean;
};
type Between = {
  type: "between";
  sub: string;
  from: string;
  to: string;
  used: boolean;
};

type Instruction = From | At | Between;

const parseString = (s: string): Instruction => {
  const at = [...s.matchAll(/^(\w+) is at ([\d-\+]+),([\d-\+]+)$/gi)];
  const between = [...s.matchAll(/^(\w+) is between (\w+) and (\w+)$/gi)];
  const from = [...s.matchAll(/^(\w+) is ([\d-\+]+),([\d-\+]+) from (\w+)$/gi)];
  switch (true) {
    case at.length > 0:
      return {
        type: "at",
        sub: at[0]![1]!,
        x: at[0]![2]!,
        y: at[0]![3]!,
        used: false,
      };
    case between.length > 0:
      return {
        type: "between",
        sub: between[0]![1]!,
        from: between[0]![2]!,
        to: between[0]![3]!,
        used: false,
      };
    case from.length > 0:
      return {
        type: "from",
        sub: from[0]![1]!,
        xdelta: from[0]![2]!,
        ydelta: from[0]![3]!,
        ref: from[0]![4]!,
        used: false,
      };
    default:
      throw new Error("invalid");
  }
};

const instructions = fs
  .readFileSync("input/day-7.txt", "utf8")
  .split("\n")
  .filter(Boolean)
  .map(parseString);

const unique = new Set(
  instructions
    .map((v) => {
      switch (v.type) {
        case "at":
          return [v.sub];
        case "between":
          return [v.sub, v.from, v.to];
        case "from":
          return [v.sub];
      }
    })
    .flatMap((r) => r),
);

// do ats first, put in seen
// then do from's that reference seen
// then look at betweens that reference seen
// repeat 2 and 3 until all seen

const locations: Record<string, [number, number]> = {};
const seen = new Set();

// ats
instructions
  .filter((i): i is At => i.type === "at")
  .forEach((i) => {
    locations[i.sub] = [Number(i.x), Number(i.y)];
    seen.add(i.sub);
    i.used = true;
  });

while (seen.size < unique.size) {
  // froms
  instructions
    .filter((i): i is From => i.type === "from" && seen.has(i.ref))
    .forEach((i) => {
      locations[i.sub] = [
        locations[i.ref]![0] + Number(i.xdelta),
        locations[i.ref]![1] + Number(i.ydelta),
      ];
      seen.add(i.sub);
      i.used = true;
    });
  instructions
    .filter((i): i is From => i.type === "from" && seen.has(i.sub))
    .forEach((i) => {
      locations[i.ref] = [
        locations[i.sub]![0] - Number(i.xdelta),
        locations[i.sub]![1] - Number(i.ydelta),
      ];
      seen.add(i.ref);
      i.used = true;
    });
  // betweens
  instructions
    .filter(
      (i): i is Between =>
        i.type === "between" && seen.has(i.from) && seen.has(i.to),
    )
    .forEach((i) => {
      locations[i.sub] = [
        (locations[i.from]![0] + locations[i.to]![0]) / 2,
        (locations[i.from]![1] + locations[i.to]![1]) / 2,
      ];
      seen.add(i.sub);
      i.used = true;
    });
  instructions
    .filter(
      (i): i is Between =>
        i.type === "between" && seen.has(i.from) && seen.has(i.sub),
    )
    .forEach((i) => {
      locations[i.to] = [
        locations[i.sub]![0] + (locations[i.sub]![0] - locations[i.from]![0]),
        locations[i.sub]![1] + (locations[i.sub]![1] - locations[i.from]![1]),
      ];
      seen.add(i.to);
      i.used = true;
    });
  instructions
    .filter(
      (i): i is Between =>
        i.type === "between" && seen.has(i.sub) && seen.has(i.to),
    )
    .forEach((i) => {
      locations[i.from] = [
        locations[i.sub]![0] - (locations[i.to]![0] - locations[i.sub]![0]),
        locations[i.sub]![1] - (locations[i.to]![1] - locations[i.sub]![1]),
      ];
      seen.add(i.from);
      i.used = true;
    });

  if (locations["SHOVEL"] != null) {
    console.log("SHOVEL", locations["SHOVEL"]);
    break;
  }

  console.log(seen.size);
}
