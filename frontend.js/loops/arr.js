// destructing
const arr = [1, 2, 3, 4, 5];
let fval = arr[0]

console.log(fval); // 1  
// es6 destructing 
// let[a,b,c,d] = arr

// console.log(a);// 1 
// console.log(b);// 2 
// console.log(c);// 1 

// let [a,,,d]= arr ;
// console.log(a,d);// 1 4 


//reset operator in destructing 
let [x,y,...z] = arr ;
console.log(x,y,z);// 1 2 [3,4,5]


// nested destructing 

let nestedarr = [1,2,[3,4,5]];
let [a,b,[c,d,e]] = nestedarr
console.log(a,b,c,d,e);// 1 2 3 4 5
// 1 2 [3,4,5]

// array methods 
// pop 
let poparr = [1,2,3,4,5,6,7,8,9] 
let popvar = poparr.pop() // remove last element

console.log(popvar); // [ 1, 2, 3, 4, 5, 6, 7, 8 ] 

// push 
let pusharr = [100,200,300] 
pusharr.push(10,"hi",{id:"kk"}) // add last element
console.log(pusharr); // [ 100, 200, 300, 10, 'hi', { id: 'kk' } ] 


// shift 
let shiftarr = [1,2,3,4,5,6,7,8] 
let shiftvar = shiftarr.shift() // remove first element
console.log(shiftvar); // 1
console.log(shiftarr); // [ 2, 3, 4, 5, 6, 7, 8 ]
// [ 2, 3, 4, 5, 6, 7, 8 ]

// unshift
let unshiftarr = [1,2,3,4,5,6,7,8]
unshiftarr.unshift(10,"hi",{id:"kk"}) // add first element
console.log(unshiftarr); // [ 10, 'hi', { id: 'kk' }, 1, 2, 3, 4, 5, 6, 7, 8 ]
// [ 10, 'hi', { id: 'kk' }, 1, 2, 3, 4, 5, 6, 7, 8 ]
// splice
let splicearr = [1,2,3,4,5,6,7,8]
splicearr.splice(2,2,"hi") // remove 2 elements from index 2 and add "hi"
console.log(splicearr); // [ 1, 2, 'hi', 5, 6, 7, 8 ]
// [ 1, 2, 'hi', 5, 6, 7, 8 ] 

//concat
let concatarr1 = [1,2,3,4,5]
let concatarr2 = [6,7,8,9,10]
let concatarr3 = [11,12,13,14,15]
let concatarr4 = concatarr1.concat(concatarr2,concatarr3) // merge arrays
console.log(concatarr4);

let newarr1 = [].concat(concatarr1,54,687,67,36,57,466)
console.log(newarr1);


// slice 
let slicearr = [1,2,3,4,5,6,7,8];
let slicearr1 = slicearr.slice(2,5) // get elements from index 2 to 5
 console.log(slicearr1); // [ 3, 4, 5 ] 

 //flat method 
 let arrflat = [1,2,35,4,[5,3,63,368,38,[353,365,345,68[63836868,
    68,5
    ,563583,436568,3436,83685,3586358
 ]]]]
 let flatarr = arrflat.flat() // remove nested array 
 console.log(flatarr); // [ 1, 2, 35, 4, 5, 3, 63, 368, 38 ]
// flat method with depth
let flatarr1 = arrflat.flat(2) // remove nested array with depth 2
console.log(flatarr1); // [ 1, 2, 35, 4, 5, 3, 63, 368, 38 ]
// flat method with depth 3
let flatarr2 = arrflat.flat(Infinity) // remove nested array with depth 3 

//fil method 
let filarr = [1,2,3,4,5,6,7,8,9]
filarr.fill(1111,2,5) // fill array with 1111 from index 2 to 5;
console.log(filarr);

//indexof 
let arr5 = [27,5,27,5687,57,2578,7]
let var1 = arr5.indexOf(5);
console.log(var1);
// lastindexOf 
let arr6 =[24,5,6,24,25,245,65]
let var2 = arr6.lastIndexOf(5);
console.log(var2);








