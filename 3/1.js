const fs = require('node:fs');


function read_file() {
 let input = fs.readFileSync("./input.txt", "utf8");
 // input = "#...#..\n.......\n..#...#\n.......\n#...#..\n.......\n..#...#";
 // input = ".##..\n.##.#\n.....\n#.##.\n..##.";
 // input = "#.#.#\n.....\n#.#.#\n.....\n#.#.#"
 // input = "#####\n#####\n#####\n#####\n#####";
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
 let count = 0;
 let n = map[0].length;
 for (let i = 0; i < map.length; i++) {
  for (let j = 0; j < n; j++) {
    if (map[i][j] == 0) {
     continue;
    }
    let max_square = Math.min(map[i].length  - j, map.length - i);
    for (let sq = 1; sq < max_square; sq++) {
     if (
      (map[i+sq][j]    == 1) &&
      (map[i+sq][j+sq] == 1) &&
      (map[i][j+sq]    == 1)) {
      count += 1;
     }
    }
  }
 }
 return count;
}

console.log(do_the_thing())
