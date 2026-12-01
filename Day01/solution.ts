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

const find3 = (lines: string[], leastCommon = false) => {
  const map = new Map();

  for (const line of lines) {
    map.set(line, (map.get(line) ?? 0) + 1);
  }

  const occurrences = Array.from(map.entries()).filter(([s]) => s !== "");

  occurrences.sort((a, b) => b[1] - a[1]);
  const lastIndex = occurrences.length - 1;

  return leastCommon
    ? +occurrences[lastIndex][0] *
        +occurrences[lastIndex - 1][0] *
        +occurrences[lastIndex - 2][0]
    : +occurrences[0][0] * +occurrences[1][0] * +occurrences[2][0];
};

// -------------
// Solve problem
// -------------

const problem1: Solver = () => {
  const result = find3(inputLines);

  return result;
};

const problem2: Solver = () => {
  const result = find3(inputLines, true);

  return result;
};

// ---------------
// Display answers
// ---------------

solveWithLogs(problem1, 1);
// Tries:
// - 134626765 => Yeah !

solveWithLogs(problem2, 2);
// Tries:
// - 220355787 => Yeah !
