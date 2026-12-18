//Program to find largest element in array
let arr = [12,14,15,02,89,93,67,0,93,-987]

let max_ele=arr[0]
for(let i=0;i<arr.length;i++){
    if(arr[i]>max_ele){
        max_ele=arr[i]
    }
}
console.log("Maximum number in array is",max_ele)
