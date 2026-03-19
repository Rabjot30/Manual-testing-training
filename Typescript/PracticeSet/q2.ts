// Write a TS code to remove the duplicate alphabets from the string without using any function
// ex:
// string = correspondence
// output = spd

let str2: string="correspondence"
let nodup: string =""
for(let i=0;i<str2.length;i++){
    let found =false;
    for(let j=0;j<str2.length;j++){
        if(str2[i]===nodup[j]){
            found = true; 
            break;
        }

   }
   if(!found){
    nodup+= str2[i];
   }
  

}
 console.log(nodup);

