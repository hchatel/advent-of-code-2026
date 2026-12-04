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

const barcodeLength = (line: string): number => {
  let barcode = [line[0]];

  // Scan line with current barcode
  for (let i = 0; i < line.length; i++) {
    if (line[i] === "?") continue;

    // Check against bar code
    const barcodeValue = barcode.at(i % barcode.length);
    if (barcodeValue === "?") {
      // Update barcode with eligible color and continue
      barcode[i % barcode.length] = line[i];
      continue;
    }

    // Update barcode entirely and start over
    if (line[i] !== barcodeValue) {
      barcode = line.substring(0, barcode.length + 1).split("");
      i = -1;
    }
  }

  return barcode.length;
};

// -------------
// Solve problem
// -------------

const problem1: Solver = () =>
  inputLines.reduce((acc, line) => (line ? acc + barcodeLength(line) : acc), 0);

const problem2: Solver = () => {
  // Test run, expected 16
  // return barcodeLength(
  //   "rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r",
  // );

  return barcodeLength(inputLines.join(""));
};

// ---------------
// Display answers
// ---------------

solveWithLogs(problem1, 1);
// Tries:
// - 7964 => Yeah !

solveWithLogs(problem2, 2);
// Tries:
// - 1579 => Yeah !
