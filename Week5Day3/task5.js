function factorial(n) {
    let ans = 1;    // declared starting number as 1 so its not multiplying by 0
    for(i=2; i<=n; i++){// loo params
      ans *= i; // *= what currently in ans with i
    }
    return ans;
}

let n = 5;
console.log(`Factorial of ${n} is ${factorial(n)}`);