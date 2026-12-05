/*
 Ideas:
 1. Find two pairs of # which share the same midpoint.
    If distance between # is equal, then its a square
 2. Find all permutations. I.e. shift down by N and across by N.
    Eval on each
*/

const fs = require('node:fs');


function read_file() {
 let input = fs.readFileSync("./input.txt", "utf8");
 // input = "..#....\n....#..\n.#....#\n...#...\n#....#.\n..#....\n....#.."; // should ret 6
 // input = "..#....\n....#..\n.#....#\n...#...\n#....#.\n..#....\n....#.."; // should ret 6
 // input = "#.###\n.##.#\n##.##\n.#.#.\n.##.#"; // should ret 5
 // input = "#######\n#######\n#######\n#######\n#######\n#######\n#######"; // should ret 196
 return input;
}

function load_map() {
 const input = read_file();
 // The grid is NxN with line breaks, so solve N(N+1) = l
 // N^2 + N - l = 0, so N = (-1 + sqrt(1 + 4 l))/(2)
 const N = Math.ceil((-1 + Math.sqrt(1 + 4 * input.length))/2);
 let arr = [];
 for (let lineNum = 0; lineNum < N; lineNum++) {
   const startIdx = (N+1)*lineNum;
   let t = [];
   for (let j = 0; j < N; j++) {
     if (input[startIdx + j] == "#") {
      t.push(1);
     } else {
      t.push(0);
     }
   }
   arr.push(t);
 }
 return arr;
}

function do_the_thing() {
 const map = load_map();
 let n = map[0].length;
 let points = [];
 for (let i = 0; i < map.length; i++) {
  for (let j = 0; j < n; j++) {
    if (map[i][j] == 0) {
     continue;
    }
    points.push([i,j]);
  }
 }
 
 let midpoints = [];
 for (let a = 0; a < points.length; a++) {
   for (let b = a + 1; b < points.length; b++) {
     // assume b > a to avoid double counting
     const point1 = points[a], point2 = points[b];
     const mp = [
      (point1[0] + point2[0])/2,
      (point1[1] + point2[1])/2
     ];
     midpoints.push([point1, point2, mp]);
   }
 }

 let count = 0;
 const similar = groupByThird(midpoints);
 for (let i = 0; i < similar.length; i++) {
  let q = similar[i];
  for (let t1 = 0; t1 < q.length; t1++) {
   for (let t2 = t1+1; t2 < q.length; t2++) {
    const [p1, p2] = q[t1];
    const [q1, q2] = q[t2];
    const d1 = [p1[0] - p2[0], p1[1] - p2[1]];
    const d2 = [q1[0] - q2[0], q1[1] - q2[1]];

    const len1 = d1[0] ** 2 + d1[1] ** 2;
    const len2 = d2[0] ** 2 + d2[1] ** 2;
    const dot = d1[0] * d2[0] + d1[1] * d2[1];
    // must be equal in length
    if (len1 != len2) {
     continue;
    }
    // dot product must be 0 (perpendicular)
    if (len1 > 0 && len1 === len2 && dot === 0) {
      count += 1;
    }
   }
  }
 }

 return count;
}

function groupByThird(tuples) {
  const groups = new Map();
  for (const t of tuples) {
    const key = JSON.stringify(t[2]);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(t);
  }
  return [...groups.values()].filter(g => g.length > 1);
}
console.log(do_the_thing())
