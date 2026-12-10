function reverse(str) {
    let rev = "";// cant be null
    for(i=str.length-1; i>=0; i--){//i starts at length of str -1 cause it starts at 0
      rev += str[i];// adds current str letter ontop of whats in rev
    }
    return rev;
}

let str = "hello";
console.log(`Reverse of ${str} is ${reverse(str)}`);