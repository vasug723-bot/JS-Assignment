function isPalindrome(n) {
    let s = n.toString();
    return s === s.split('').reverse().join('');
}

let N = parseInt(prompt("Enter N:"));
let K = parseInt(prompt("Enter K:"));

let found = -1;

for (let X = 0; X <= 100000; X++) {
    let val = N + X;
    if (val % K === 0 && isPalindrome(val)) {
        found = X;
        break;
    }
}

alert(found);