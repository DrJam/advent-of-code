import { readFile } from "node:fs/promises";
import * as common from "../../common/common.js";

function run(input) {
	let lines = common.getLines(input);
	console.log("test");
	let result = getResult(line);
}

function getResult(line:string) {
	let max = line.length - 1;
	let cur = 0;
	let done = false;
	while (max > cur && !done) {
		let jump;
    let remaining = line.substring(cur)
    console.log(remaining)
    done=true
  }
}

function execute() {
	readFile("./2026/dayX/test.txt").then((value) => run(value.toString()));
	readFile("./2026/dayX/input.txt").then((value) => run(value.toString()));
}

export default { execute };
