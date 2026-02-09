let arr = [5,58,27,257,2257,42,2587];
arr.sort();
console.log(arr);//[2257,257,2587,27,42,5,58] // change in the value of ASCCI value

  
// reverse 
let arr1 = [5,58,27,257,2257,42,2587];
arr1.reverse(); 
console.log(arr1);//[2587,42,2257,257,27,58,5] // reverse the array 

// includes returns only boolean values
let arr2 = [5,58,27,257,2257,42,2587]; 
console.log(arr2.includes(5));//true
console.log(arr2.includes(10));//falsec


//join 
let arr3 = [5,58,27,257,2257,42,2587];
let joined = arr.join(".") // join the array with "." 
console.log(joined);

//tostring 
let arr4 = [5,58,27,257,2257,42,2587]; 
let str = arr4.toString("kkk"); // convert the array to string
console.log(str);// 5,58,27,257,2257,42,2587 it can't change but split the array with commas 
// 
// right tto bl



        