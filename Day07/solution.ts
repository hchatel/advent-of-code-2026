import { solveWithLogs } from "../utils/logs.ts";
import { readInput } from "../utils/readInput.ts";
import { Solver } from "../utils/types.ts";

// --------------
// Problem Inputs
// --------------

type InputLine = string;
type Coord = [number, number];

// Read file
const inputLines: InputLine[] = readInput(import.meta.dirname).split("\n");

// -------------------
// Your functions here
// -------------------

const findLocation = (spotId: string) => {
  const map = new Map<string, { op: string; pos?: Coord }>();
  for (const line of inputLines) {
    if (line) {
      const [id, op] = line.split(" is ");
      map.set(id, { op });
    }
  }

  let dependencyIds = [spotId];

  while (dependencyIds.length) {
    const locationId = dependencyIds[dependencyIds.length - 1];
    const location = map.get(locationId);
    if (!location) {
      console.log({ dependencyIds });
      return `Woops, location ${location} not found`;
    }
    if (location.pos) continue;
    if (location.op.startsWith("at")) {
      map.set(locationId, {
        ...location,
        pos: location.op.substring(3).split(",").map(Number) as Coord,
      });
      dependencyIds = dependencyIds.filter((id) => id !== locationId);
      continue;
    }
    if (location.op.includes(" from ")) {
      const [distance, refId] = location.op.split(" from ");
      const refPos = map.get(refId)?.pos;
      if (refPos) {
        const diff = distance.split(",").map(Number) as Coord;
        location.pos = [refPos[0] + diff[0], refPos[1] + diff[1]];
        map.set(locationId, location);
        dependencyIds = dependencyIds.filter((id) => id !== locationId);
      } else {
        dependencyIds.push(refId);
      }
      continue;
    }
    if (location.op.startsWith("between ")) {
      const [refAId, refBId] = location.op
        .substring("between ".length)
        .split(" and ");
      const refAPos = map.get(refAId)?.pos;
      if (!refAPos) {
        dependencyIds.push(refAId);
      }
      const refBPos = map.get(refBId)?.pos;
      if (!refBPos) {
        dependencyIds.push(refBId);
      }

      if (refAPos && refBPos) {
        location.pos = [
          (refAPos[0] + refBPos[0]) / 2,
          (refAPos[1] + refBPos[1]) / 2,
        ];
        map.set(locationId, location);
        dependencyIds = dependencyIds.filter((id) => id !== locationId);
      }
      continue;
    }
  }

  return map.get(spotId)?.pos?.join(",") ?? `${spotId} not found`;
};

// -------------
// Solve problem
// -------------

// 1. Create map of id: op, details, position
// 2. Start from SHOVEL and push dependencies in array
// 3. While dependencies, find positions of locations

const problem1: Solver = () => {
  // console.log("Input lines: ", inputLines);
  return findLocation("SHOVEL");
};

const problem2: Solver = () => {
  return findLocation("PWP");
};

// ---------------
// Display answers
// ---------------

solveWithLogs(problem1, 1);
// Tries:
// - 16477,15111 => Yeah !

solveWithLogs(problem2, 2);
// Tries:
// -
