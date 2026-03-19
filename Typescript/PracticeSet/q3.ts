/*Write a TS code to remove the duplicate vowels from the String without using my function 
ex:
string = correspondance
output: crrspndnc
*/

let str3: string="correspondence";
let result: string="";
for(let i=0;i<str3.length;i++){
    let ch=str3[i];
    if(ch!='a'&&ch!='e'&&ch!='i'&&ch!='o'&&ch!='u'){
        result += ch;
    }
}
console.log(result);