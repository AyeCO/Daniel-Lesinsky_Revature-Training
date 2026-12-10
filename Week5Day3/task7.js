let myArray = [12, 5, 8, 21, 3];

let sum = 0;
let largest = 0;
let evenArr = [];
let arrPlace = 0;
for (i = 0; i < myArray.length; i++){
  sum += myArray[i];
  if(largest < myArray[i]) largest = myArray[i];
  if(myArray % 2 == 0){
    evenArr[arrPlace] = myArray[i];
    arrPlace++;
  }
}


console.log(`Sum of array is ${sum}`);
console.log(`Largest number in array is ${largest}`);
console.log(`Even only array is ${evenArr}`);