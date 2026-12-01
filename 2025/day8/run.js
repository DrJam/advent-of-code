import { readFile } from "node:fs/promises";
import * as common from "../../common/common.js";

const distMap = [];

function getKey([ax, ay, az], [bx, by, bz]) {
  return `${ax},${ay},${az} -> ${bx},${by},${bz}`;
}

function getKeyPart([x, y, z]) {
  return `${x},${y},${z}`;
}

function splitKey(key) {
  const [a, b] = key.split(" -> ");
  return [a, b];
}

function distance([ax, ay, az], [bx, by, bz]) {
  const xDist = Math.abs(ax - bx);
  const yDist = Math.abs(ay - by);
  const zDist = Math.abs(az - bz);
  return Math.sqrt(xDist ** 2 + yDist ** 2 + zDist ** 2);
}

function buildDistMap(points) {
  for (let i = 0; i < points.length; i++) {
    const a = points[i];
    for (let j = 0; j < points.length; j++) {
      if (i === j) continue;
      const b = points[j];
      const key = getKey(a, b);
      const reverseKey = getKey(b, a);
      if (!distMap[key] && !distMap[reverseKey]) {
        distMap[key] = distance(a, b);
      }
    }
  }
}

function findShortestPair() {
  let [keys, values] = [Object.keys(distMap), Object.values(distMap)];
  const minDist = Math.min(...values);
  const minIndex = values.indexOf(minDist);
  return keys[minIndex];
}

function runPart1(lines, limit) {
  let circuits = lines;
  let connected = 0;
  while (connected < limit - 1) {
    const shortestPairKey = findShortestPair();
    delete distMap[shortestPairKey];

    let [a, b] = splitKey(shortestPairKey);

    let inSameCircuit = circuits.some((circuit) => {
      return circuit.some((value) => value == a) && circuit.some((value) => value == b);
    });
    if (inSameCircuit) continue;

    let aCircuitIndex = circuits.findIndex((circuit) => circuit.includes(a));
    let bCircuitIndex = circuits.findIndex((circuit) => circuit.includes(b));
    if (aCircuitIndex === -1 && bCircuitIndex === -1) {
      circuits.push([a, b]);
    } else if (aCircuitIndex !== -1 && bCircuitIndex === -1) {
      circuits[aCircuitIndex].push(b);
    } else if (aCircuitIndex === -1 && bCircuitIndex !== -1) {
      circuits[bCircuitIndex].push(a);
    } else if (aCircuitIndex !== -1 && bCircuitIndex !== -1 && aCircuitIndex !== bCircuitIndex) {
      let aCircuit = circuits[aCircuitIndex];
      let bCircuit = circuits[bCircuitIndex];
      circuits[aCircuitIndex] = aCircuit.concat(bCircuit);
      circuits.splice(bCircuitIndex, 1);
    }
    connected++;
  }
  return circuits;
}

function getPart1Result(circuits) {
  circuits.sort((a, b) => b.length - a.length);
  return circuits[0].length * circuits[1].length * circuits[2].length;
}

function run(input, limit) {
  let lines = common.getLines(input);
  lines = lines.map((line) => line.split(",").map(Number));
  buildDistMap(lines);

  let circuits = lines.map((line) => [line.join(",")]);
  circuits = runPart1(circuits, limit);

  console.log(`Part 1: ${getPart1Result(circuits)}`);
}

function execute() {
  // readFile("./2025/day8/test.txt").then((value) => run(value.toString(), 10));
  readFile("./2025/day8/input.txt").then((value) => run(value.toString(), 2));
}

export default { execute };
