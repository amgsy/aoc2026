use std::fs;
use std::error::Error;

enum Replacement {
    CanReplace,
    NotReplace,
    CompatiblityIssue
}

fn can_replace(a: &u8, b: &u8) -> Replacement {
    // check if a can be replaced by b
    if a == &b'?' || a == b {
        Replacement::CanReplace
    } else if a != &b'?' && b != &b'?' {
        Replacement::CompatiblityIssue
    } else {
        Replacement::NotReplace
    }
}

fn solve_one(line: &str) -> u32 {
    // If at most 1 character is present, we just return 1.
    // E.g. ??r??r? or ???
    // Strategy:
    // Loop i from 0 to len
    // Check if a string of length i could work.
    //     Put into a grid.
    //     If 0th from each row is compatible, and 1st, etc. then
    //         return i

    // E.g. ??? can be split into
    // ?
    // ?
    // ?. Each is compatible with the other, so return 1.
    // o??v???y can become
    // o??v?
    // ??y. Neither conflicts. So return 5.
    let output = String::new();

    for length in 1..line.len() {
        // check if length will work
        let b = &line.as_bytes();
        let v = &mut b[..length].to_vec();
        let mut conflicts: bool = false;
        'row_loop: for row in 1..(line.len().div_ceil(length)) {
            // check each row doesn't conflict
            for i in 0..length {
                let ch = match b.iter().nth(row*length + i) { Some(t) => t, _ => {continue} };
                let vi = match v.iter().nth(i) { Some(t) => t, _ => {continue} };
                match can_replace(vi, ch) {
                    Replacement::NotReplace => { continue },
                    Replacement::CanReplace => {
                        v[i] = *ch;
                    },
                    Replacement::CompatiblityIssue => {
                        conflicts = true;
                        break 'row_loop;
                    },
                }
            }
        }
        if !conflicts {
            return length as u32;
        }
    }

    line.len() as u32
}

fn prob_one(msg: &str) -> u32{
    // tests
    // println!("{}", solve_one("o??v???y")); // should be 5
    // println!("{}", solve_one("??bg?v??")); // should be 4
    // println!("{}", solve_one("??b?????")); // should be 1
    // println!("{}", solve_one("???????")); // should be 1
    
    // let msg: String = String::from("rgbrgbrgbr\n?rv\no??v???y\n??bg?v??\n??b?????\n???"); //
    // should output 16
    let lines = msg.split("\n");
    let mut sum: u32 = 0;
    for line in lines {
        if line.len() == 0 {continue}
        sum += solve_one(line);
    }
    sum
}

fn prob_two(msg: &str) -> u32 {
    let lines = msg.split("\n");
    let mut s: String = String::new();
    for line in lines {
        if line.len() == 0 {continue}
        s.push_str(line);
    }
    solve_one(&s)
}

fn main() -> Result<(), Box<dyn Error>>{
    let msg: String = fs::read_to_string("./input.txt")?;

    println!("Problem 1: {}", prob_one(&msg));
    println!("Problem 2: {}", prob_two(&msg));
    Ok(())
}
