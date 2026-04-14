let N = parseInt(prompt("Enter N:"));
let seed = parseInt(prompt("Enter seed:"));

let curr = N;

for (let i = 0; i < 3; i++) {
    if (curr % 2 === 0) {
        curr = curr / 2 + seed;
    } else {
        curr = curr * 3 - seed;
    }
}

let str = curr.toString();

if (curr >= 100 && curr <= 999 && str[1] == seed.toString()) {
    alert("YES, " + curr);
} else {
    alert("NO, " + curr);
}