import { futimesSync } from "fs";

function add(){
    let num1:number=10;
    let num2:number=20;
    console.log(`Addition is:${num1+num2}`);
}
function substraction(num1: number, num2:number)
{
console.log(`Substraction is: ${num1-num2}`);
}
function multipl(num1: number, num2:number) :number
{
return num1*num2;
}
add()
substraction(20,13)
console.log(multipl(10,3))

function personInfo(name: string, city: string, age?:number){
    if(age){
        console.log(`Name:${name}, Age:${age}, city:${city}`)
    }
    
}

personInfo("Arpit", "Ddn")
personInfo("Arpit", "Ddn", 22)

function overloadingDemo(n1:number, n2:number): number;
function overloadingDemo(s1:string, s2:string): string;

function overloadingDemo(arg1: any, arg2: any): any
{
    if(typeof arg1 ==="number" && typeof arg2==="number")
    {
        return arg1+arg2;
    }
}

const multiply=(num1: number, num2: number) =>{
    return num1*num2;
}

