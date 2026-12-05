import { solveWithLogs } from "../utils/logs.ts";
import { readInput } from "../utils/readInput.ts";
import { Solver } from "../utils/types.ts";

// --------------
// Problem Inputs
// --------------

type InputLine = string;

// Read file
const buttons: InputLine[] = readInput(import.meta.dirname)
  .split("\n")[0]
  .split(" ");

// -------------------
// Your functions here
// -------------------

// Step 1: Define operations

const oct = (value: number): number => {
  let result = "";
  while (value) {
    const remainder = value % 8;
    result = String(remainder) + result;
    value = Math.floor(value / 8);
  }

  return +result;
};

const bksp = (value: number): number => {
  return Math.floor(value / 10);
};

const mul = (value: number, button: string) => {
  return value * +button.substring(2, button.length - 1);
};

const div = (value: number, button: string) => {
  return Math.floor(value / +button.substring(2, button.length - 1));
};

const rep = (value: number, button: string) => {
  const [A, B] = button.substring(1, button.length - 1).split("->");
  return +String(value).replaceAll(A, B);
};

const app = (value: number, button: string) => {
  return value * 10 + +button.substring(1, button.length - 1);
};

const pressButton = (value: number, button: string): number => {
  switch (true) {
    case button === "[oct]":
      return oct(value);
    case button === "[bksp]":
      return bksp(value);
    case button.startsWith("[*"):
      return mul(value, button);
    case button.startsWith("[/"):
      return div(value, button);
    case button.includes("->"):
      return rep(value, button);
    default:
      return app(value, button);
  }
};

// Step 2: Loop through every possible combinations and find possible solutions
// Idea 1:
// - Store every "[value/button]: solution" in a map to avoid doing the same operations twice
// - At the end, retrieve every solutions with initial value of 0, keep unique solutions and sum them
// ...not implemented, switch to idea 2

// Idea 2:
// - Find every possible value reachable from 0 by looping over every buttons
// - Start again, but find every possible value reachable from first set
// - Do it one last time => It gives every result from any 3 button press

// -------------
// Solve problem
// -------------

const problem1: Solver = () => {
  const solutions = new Set<number>([0]);

  for (let i = 0; i < 3; i++) {
    for (const start of Array.from(solutions)) {
      for (const button of buttons) {
        solutions.add(pressButton(start, button));
      }
    }
  }

  return solutions.values().reduce((acc, v) => acc + v, 0);
};

const problem2: Solver = () => {
  const solutions = new Set<number>([0]);
  let prevSize;

  do {
    prevSize = solutions.size;
    for (const start of Array.from(solutions)) {
      for (const button of buttons) {
        const result = pressButton(start, button);
        if (result < 10000) {
          solutions.add(result);
        }
      }
    }
  } while (prevSize < solutions.size);

  return solutions.values().reduce((acc, v) => acc + v, 0);
};

// ---------------
// Display answers
// ---------------

solveWithLogs(problem1, 1);
// Tries:
// - 21665 => Yeah !

solveWithLogs(problem2, 2);
// Tries:
// - 40020712 => Yeah !
