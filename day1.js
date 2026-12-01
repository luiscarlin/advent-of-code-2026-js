import fs from "node:fs";

const nums = fs
  .readFileSync("./day1.in", "utf8")
  .split("\n")
  .filter(Boolean)
  .map(Number);

const counts = new Map();

for (const num of nums) {
  counts.set(num, (counts.get(num) ?? 0) + 1);
}

const byFreq = [...counts].sort((a, b) => b[1] - a[1]);

const product = (arr) =>
  arr.map((n) => n[0]).reduce((acc, curr) => acc * curr, 1);

console.log("part 1", product(byFreq.slice(0, 3)));
console.log("part 2", product(byFreq.slice(-3)));
