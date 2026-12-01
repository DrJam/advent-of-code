import { readFile } from "node:fs/promises";
import * as common from "../../common/common.js";

const SPLITTER = "^";

let map;

let splitCount = 0;

function up([x, y]) {
  return [x, y - 1];
}

function left([x, y]) {
  return [x - 1, y];
}

function right([x, y]) {
  return [x + 1, y];
}

function getMap([x, y]) {
  if (y < 0 || y >= map.length) return 0;
  if (x < 0 || x >= map[y].length) return 0;
  return map[y][x];
}

function addValueTo(value, [x, y]) {
  if (y < 0 || y >= map.length) return;
  if (x < 0 || x >= map[y].length) return;
  if (getMap([x, y]) == SPLITTER) return;
  map[y][x] = map[y][x] + value;
}

function runBeamSimulation() {
  for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map[y].length; x++) {
      let herePos = [x, y];
      let abovePos = up(herePos);
      let here = getMap(herePos);
      let above = getMap(abovePos);
      if (here == SPLITTER && above != SPLITTER && above > 0) {
        splitCount++;
        addValueTo(above, left(herePos));
        addValueTo(above, right(herePos));
      } else if (above != SPLITTER && above > 0) {
        map[y][x] = map[y][x] + above;
      }
    }
  }
}

function getMapFromLines(lines) {
  return lines.map((line) =>
    common.getCharacters(line).map((char) => {
      if (char === "S") return 1;
      if (char === "^") return "^";
      if (char === ".") return 0;
    })
  );
}

function run(input) {
  let lines = common.getLines(input);

  map = getMapFromLines(lines);

  runBeamSimulation();

  // draw the map
  // map.forEach((line) => {
  //   console.log(line.join(" "));
  // });

  let sumOfFinalRow = map[map.length - 1].reduce((a, b) => {
    if (b == SPLITTER) return a;
    return a + b;
  }, 0);

  console.log("Part 1:", splitCount);
  console.log("Part 2:", sumOfFinalRow);
}

function execute() {
  // readFile("./2025/day7/test.txt").then((value) => run(value.toString()));
  readFile("./2025/day7/input.txt").then((value) => run(value.toString()));
}

export default { execute };
