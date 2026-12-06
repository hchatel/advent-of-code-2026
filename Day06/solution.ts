import { solveWithLogs } from "../utils/logs.ts";
import { readInput } from "../utils/readInput.ts";
import { Solver } from "../utils/types.ts";

// --------------
// Problem Inputs
// --------------

type InputLine = string;

// Read file
const inputLines: InputLine[] = readInput(import.meta.dirname).split("\n");

// -------------------
// Your functions here
// -------------------

// Idea 1: Assuming the final pattern is a perfect grid, remove outer layers until only the center remains
// Idea 2: Assuming the final pattern is a perfect grid, find corners, then find position at equal distance of corners
// Idea 3: Print grid and find center manually

const getMap = (inputLines: InputLine[]) => {
  const map = new Map<string, string[]>();
  for (const line of inputLines) {
    if (line) {
      const [id, linksStr] = line.split("-");
      const linkedIds = linksStr.split(",");
      // Direct link
      map.set(id, Array.from(new Set([...(map.get(id) ?? []), ...linkedIds])));
      // Reverse link
      for (const linkedId of linkedIds) {
        map.set(
          linkedId,
          Array.from(new Set([...(map.get(linkedId) ?? []), id])),
        );
      }
    }
  }

  return map;
};

// -------------
// Solve problem
// -------------

const problem1: Solver = () => {
  // console.log("Input lines: ", inputLines);
  const map = getMap(inputLines);

  // Check wether every light bulb is connected to its neighbours in a square pattern
  // const stats: Record<number, number> = {};
  // for (const [id, links] of map.entries()) {
  //   stats[links.length] = (stats[links.length] ?? 0) + 1;
  // }
  // console.log({ stats})

  while (map.size > 1) {
    const entries = [...map.entries()];
    for (const [id, links] of entries) {
      if (links.length < 4) {
        map.delete(id);
        for (const link of links) {
          if (map.has(link))
            map.set(link, map.get(link)?.filter((l) => l !== id) ?? []);
        }
      }
    }
  }

  return [...map.keys()][0];
};

// Idea: Store ids into a map to get relative positions of given IDs
// Based on actual and new coordinates of IDs 1, 2, 3, get the transformation matrix to get from one position to the other
// Compute new coordinates of ID 2026

// const problem2: Solver = () => {
//   return 0;
// };

// ---------------
// Display answers
// ---------------

solveWithLogs(problem1, 1);
// Tries:
// -

// solveWithLogs(problem2, 2);
// Tries:
// -
