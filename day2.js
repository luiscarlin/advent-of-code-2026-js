import fs from "node:fs";

function part1() {
  const input = fs.readFileSync("./day2.in", "utf8").trim();

  const pattern = "roygbv";

  const getPos = (char) => pattern.indexOf(char);

  let cur = "r";
  let steps = 0;

  for (let nextChar of input) {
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
  }

  console.log("part 1", steps);
}

function part2() {
  const input = fs.readFileSync("./day2.in", "utf8").trim();

  const pattern = "roygbv";

  const getPos = (char) => pattern.indexOf(char);

  let cur = "r";
  let steps = 0;

  for (let nextChar of input) {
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
  }

  console.log("part 1", steps);
}
part1();
part2();
