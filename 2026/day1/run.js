import { readFile } from "node:fs/promises";
import * as common from "../../common/common.js";

function run(input) {
	let lines = common.getLines(input);
	let ids = new Set(lines);
	let counts = [];
	ids.forEach((id) => {
		let count = lines.filter((x) => x == id).length;
		counts.push({
			id: parseInt(id),
			count,
		});
	});
	counts.sort((a, b) => b.count - a.count);

	let length = counts.length;
	if (length > 2) {
		let threeMostMultiplied = counts[0].id * counts[1].id * counts[2].id;
		console.log(threeMostMultiplied);
		let threeLeastMultiplied = counts[length - 1].id * counts[length - 2].id * counts[length - 3].id;
		console.log(threeLeastMultiplied);
	}
}

function execute() {
	readFile("./2026/day1/test.txt").then((value) => run(value.toString()));
	readFile("./2026/day1/input.txt").then((value) => run(value.toString()));
}

export default { execute };
