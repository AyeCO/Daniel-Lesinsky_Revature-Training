function checkEvenOdd(num) {
    if( num % 2 == 1) return "odd";
    else return "even";
}

let num = 7; //variable declaration
console.log(`${num} is ${checkEvenOdd(num)}`); // function call with declared var
console.log(`4 is ${checkEvenOdd(4)}`); // function call with param.