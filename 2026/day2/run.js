import { readFile } from "node:fs/promises";
import * as common from "../../common/common.js";

const MAP = "roygbv";
const getPos = (letter) => MAP.indexOf(letter);

function run(input) {
	let lines = common.getLines(input);
	lines.forEach((line, index) => {
		console.log(`=== ${index} ===`);
		console.log(getResult1(line));
		let result2 = getResult2(line);
		console.log(result2);
		console.log(getResult1(result2));
	});
}

function getResult2(line) {
	let program = line.split("");

	let cur = MAP[0];
	let tempProgram = program;
	let output = "";
	while (tempProgram.length) {
		let extract = tempProgram.filter((x) => x[0] == cur);
		output += extract.join("");
		let remain = tempProgram.filter((x) => x[0] != cur);
		tempProgram = remain;
		cur = MAP.split("").findLast((x) => x != cur && tempProgram.some((y) => x == y));
	}
	return output;
}

function getResult1(line) {
	let program = line.split("");
	let currentPos = 0;
	let distance = 0;
	program.forEach((item) => {
		item = item[0];
		let targetPos = getPos(item);
		let jump = 0;
		if (targetPos <= currentPos) {
			jump = 6 - (currentPos - targetPos);
		} else {
			jump = targetPos - currentPos;
		}
		distance += jump;
		currentPos = targetPos;
	});
	return distance;
}

function execute() {
	readFile("./2026/day2/test.txt").then((value) => run(value.toString()));
	readFile("./2026/day2/input.txt").then((value) => run(value.toString()));
}

export default { execute };
