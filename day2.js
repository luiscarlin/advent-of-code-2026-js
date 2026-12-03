import fs from "node:fs";

const input = fs.readFileSync("./day2.in", "utf8").trim();

// console.log(input);

const pattern = "roygbv";

const getPos = (char) => pattern.indexOf(char);

let cur = "r";
let steps = 0;

for (let nextChar of input) {
  // console.log();
  // console.log("cur", cur);
  // console.log("nextChar", nextChar);

  if (nextChar === cur) {
    steps += 6;
    continue;
  }

  let numSteps = getPos(nextChar) - getPos(cur);

  if (numSteps < 0) {
    numSteps += 6;
  }

  steps += numSteps;
  cur = nextChar;
  // console.log("numSteps", numSteps);
  // console.log("steps", steps);
}

console.log("part 1", steps);
