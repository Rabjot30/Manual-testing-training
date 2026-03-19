let names: string[]=["Ab", "Bc", "Cd", "De"];
console.log("Name Array:",names)
console.log("NAme1:", names[0]);

for(let i=0;i<names.length;i++){
    console.log(`Name at index ${i} is ${names[i]}`)
}

let numbers: readonly number[]= [1,2,3,4,5];
let newArray = numbers.map((value) => value*2);
console.log("Number Array:" +numbers)
console.log("New Array", newArray)
let oddNumber =numbers.filter((value)=>value%2!==0);
console.log("Odd numbers are ", oddNumber)
let sum = numbers.reduce((accumulator, currentValue)=> accumulator,0);
console.log("Sum of Array is: ", sum)