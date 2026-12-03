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

const findSquares = (inputLines: InputLine[]): number => {
  let count = 0;
  // For each spot of the map:
  for (let i = 0; i < inputLines.length; i++) {
    for (let j = 0; j < inputLines[i].length; j++) {
      // Find top-left corner
      if (inputLines[i][j] === "#") {
        // Then for each position of the remaining row
        for (
          let size = 1;
          size < inputLines[i].length - j && size < inputLines.length - i;
          size++
        ) {
          // Find corners
          if (
            inputLines[i][j + size] === "#" &&
            inputLines[i + size][j] === "#" &&
            inputLines[i + size][j + size] === "#"
          ) {
            count++;
          }
        }
      }
    }
  }

  return count;
};

const findSquaresWithRotation = (inputLines: InputLine[]): number => {
  let count = 0;
  // For each spot of the map:
  for (let i = 0; i < inputLines.length; i++) {
    for (let j = 0; j < inputLines[i].length; j++) {
      // Find top-left corner
      if (inputLines[i][j] === "#") {
        // Then for each position of the bottom right corner of the map
        for (
          let a = 1;
          a < inputLines[i].length - j && a < inputLines.length - i;
          a++
        ) {
          for (let b = 0; b <= j && a + b < inputLines.length - i; b++) {
            // Find corners
            if (
              inputLines[i + b][j + a] === "#" &&
              inputLines[i + a][j - b] === "#" &&
              inputLines[i + a + b][j + a - b] === "#"
            ) {
              count++;
            }
          }
        }
      }
    }
  }

  return count;
};

// Fuuuusion !
const findSquares2 = (
  inputLines: InputLine[],
  withRotation = false,
): number => {
  let count = 0;
  // For each spot of the map:
  for (let i = 0; i < inputLines.length; i++) {
    for (let j = 0; j < inputLines[i].length; j++) {
      // Find top-left corner
      if (inputLines[i][j] === "#") {
        // Then for each position of the bottom right corner of the map
        for (
          let a = 1;
          a < inputLines[i].length - j && a < inputLines.length - i;
          a++
        ) {
          for (
            let b = 0;
            (b === 0 || withRotation) &&
            b <= j &&
            a + b < inputLines.length - i;
            b++
          ) {
            // Find corners
            if (
              inputLines[i + b][j + a] === "#" &&
              inputLines[i + a][j - b] === "#" &&
              inputLines[i + a + b][j + a - b] === "#"
            ) {
              count++;
            }
          }
        }
      }
    }
  }

  return count;
};

// -------------
// Solve problem
// -------------

const problem1: Solver = () => {
  return findSquares2(inputLines);
};

const problem2: Solver = () => {
  return findSquares2(inputLines, true);
};

// ---------------
// Display answers
// ---------------

solveWithLogs(problem1, 1);
// Tries:
// - 364 => Yeah !

solveWithLogs(problem2, 2);
// Tries:
// - 1594 => Yeah !
