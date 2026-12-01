import fs from 'node:fs';

let test = [57,
57,
55,
57,
76,
78,
57,
45,
43,
78,
43,
76,
43,
78,
57,
45,
57,
76,
43,
43,
  76]




const lines = fs
    .readFileSync('./day1.in', 'utf8')
    .split('\n')
    .filter(Boolean);


console.log(lines)


const map = new Map()

for (const num of lines) {
  if (map.has(num)) {
    map.set(num, map.get(num)+1)
  }
  else {
    map.set(num, 1)
  }
}


const sorted = [...map].sort((a, b) => b[1] - a[1])
console.log(sorted[0][0]*sorted[1][0] * sorted[2][0])




const asc = [...map].sort((a, b) => a[1] - b[1])
console.log(asc[0][0]*asc[1][0] * asc[2][0])
