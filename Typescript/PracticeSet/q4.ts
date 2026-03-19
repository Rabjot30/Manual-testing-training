/* write a ts code to sort the array in ascending order without using any function
ex:
array =8,2,5,1,4,9,7,6,3
output = 1,2,3,4,5,6,7,8,9
*/

let arr: number[]=[8,2,5,1,4,9,7,6,3]
for (let i=0;i<arr.length;i++){
  for (let j=0; j<arr.length-1;j++){
    if(arr[j]>arr[j+1]){
        let temp=arr[j];
        arr[j]=arr[j+1];
        arr[j+1]=temp;
    }
  }
}
console.log(arr);