/* Wrte a pgrm to print whether a student is early, late or in time for 
exam 9:30am is the on time, if as tudent arrives before 9:30 then print 
'EARLY' and if the student arrives afer 9.30 then print 'LATE' and 'On-Time'
 if student reaches at 9.30

 cal the BMI of a person BMI = weight / (height *height)
 enderweight <18.5
 normal >18.5 and <25
 over weight >=25 and <30
 obesity >30
 */

 /* let examTime: number=9.5;
 if(examTime<9.5){
    console.log("EARLY");
 }
 else if(examTime==9.5){
    console.log("ON-TIME")
 }
 else if(examTime>9.5){
    console.log("LATE");
 }
*/

let weight:  number=140;
let height: number=2.1;
let BMI=weight/(height*height);
if(BMI<18.5){
    console.log("Underweight");
}
else if(BMI>18.5 && BMI<25){
    console.log("Normal weight");
}
else if(BMI>25 && BMI<30){
    console.log("OverWeight");
}
else{
    console.log("Obesity");
}

