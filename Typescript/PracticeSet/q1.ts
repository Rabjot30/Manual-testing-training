// Write a TS code to reverse a string value without using a function
// ex: 
// string = TypeScript
// Reverse = tpircSepyT

let str: string="TypeScript";
let rev:string="";
for (let i =0;i<str.length;i++){
    rev = str[i] + rev;
}
console.log(`${rev}`)