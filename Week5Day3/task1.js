let principal = 1000;
let rate = 5;
let time = 2;

// calculates simple interest
function simpleInterest(p, r, t) {
    return (p * r * t) / 100;
}

// Arrow function
const totalAmount = (p, si) => { return p + si; }

let si = simpleInterest(principal, rate, time);
let total = totalAmount(principal, si);

console.log(`Principal: ${principal}`);
console.log(`Rate: ${rate}`);
console.log(`Time: ${time}`);
console.log(`Simple Interest: ${si}`);
console.log(`Total Amount: ${total}`);