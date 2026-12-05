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

// -------------
// Solve problem
// -------------

const problem1: Solver = () => {
  console.log("Input lines: ", inputLines);

  return 0;
};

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
