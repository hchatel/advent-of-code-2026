import { solveWithLogs } from "../utils/logs.ts";
import { readInput } from "../utils/readInput.ts";
import { Solver } from "../utils/types.ts";

// --------------
// Problem Inputs
// --------------

type InputLine = string;

// Read file
const inputLines: InputLine[] = readInput(import.meta.dirname).split("\n");

const SEED = inputLines[0].replace("Seed: ", "");
const START = +inputLines[1].replace("Password start: ", "") - 1;
const LENGTH = +inputLines[2].replace("Password length: ", "");

// -------------------
// Your functions here
// -------------------

// Naive approach
const getPassword = (start: number) => {
  let step = 1;
  let string = SEED;

  while (string.length < start + LENGTH) {
    string += string
      .substring(step - 1, 2 * step - 1)
      .split("")
      .reverse()
      .join("");
    step++;
  }

  return string.substring(start, start + LENGTH);
};

const getFarPassword = () => {
  return "";
};

// -------------
// Solve problem
// -------------

const problem1: Solver = () => {
  return getPassword(START);
};

const problem2: Solver = () => {
  //return getPassword(START + 100000000000000); // Won't solve (who could have guessed)
  return getFarPassword();
};

// ---------------
// Display answers
// ---------------

// solveWithLogs(problem1, 1);
// Tries:
// - sdpbwhcbpghcssbw => Yeah !

solveWithLogs(problem2, 2);
// Tries:
// -
