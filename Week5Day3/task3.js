function findLargest(f, s, t) {
    let num = f;
    if( num < s ) num = s; // if f is lesser than s
    if (num < t) num = t; // if whatever is in num is less that t
    return num;
}

console.log(`Largest number is ${findLargest(4, 2, 7)}`);