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

const PATTERN = "roygbv";
const REVPATTERN = "rvbgyo";
const PATLEN = PATTERN.length;
const MAP = new Map();
for (const color of PATTERN.split("")) {
  MAP.set(color, PATTERN.indexOf(color));
}

const pathLength = (path: string): number => {
  let prev = 0;
  return path.split("").reduce((acc, color) => {
    const jump = (MAP.get(color) - prev + PATLEN) % PATLEN || PATLEN;
    prev = MAP.get(color);
    return acc + jump;
  }, 0);
};

// Idea 1:
// While remaining colors
//   Get next color from PATTERN, starting from r, in reverse order
//   Count color occurrences
//   Add (6 * (occ - 1) + jump from previous color) to total length
//   Remove all occurrences of color from string

// Improvement: start by removing color and compare remaining path length to know occurrences
const maxPathLength = (path: string): number => {
  let remainingPath = path;
  let prev = 0;
  let pathLength = 0;

  for (const color of REVPATTERN) {
    const prevPath = remainingPath;
    remainingPath = remainingPath.replaceAll(color, "");
    const occ = prevPath.length - remainingPath.length;
    if (occ) {
      const jump = (MAP.get(color) - prev + PATLEN) % PATLEN || PATLEN;
      pathLength += jump + 6 * (occ - 1);
      prev = MAP.get(color);
    }
  }

  return pathLength;
};

// -------------
// Solve problem
// -------------

const problem1: Solver = () => {
  return pathLength(inputLines[0]);
};

const problem2: Solver = () => {
  return maxPathLength(inputLines[0]);
};

// ---------------
// Display answers
// ---------------

// solveWithLogs(problem1, 1);
// Tries:
// - 3743 => Yeah !

solveWithLogs(problem2, 2);
// Tries:
// - 6241 => Yeah !
