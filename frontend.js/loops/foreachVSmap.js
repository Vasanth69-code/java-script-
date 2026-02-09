let fruits = ["apple","banana","oragnge","mango"];
fruits.forEach(printfruit); // for each method

function printfruit(currentelement , index , size){
     console.log(currentelement,index,size);     
}
// //syntax
// array.forEach(callback(currentValue[, index[, array]])[, thisArg])
// callback: Function to execute for each element, taking three arguments: 
// currentValue: The current element being processed in the array.
// index (Optional): The index of the current element being processed in the array.
// array (Optional): The array forEach() was called upon.


// map 
let a3 = fruits.map(function (currentelement,index,size){// callbackfn — A function that accepts up to three arguments. The map method calls the callbackfn function one time for each element in the array.
    console.log(currentelement,index,size); 
    return currentelement + "fruit" // return new array 
    
})
console.log(a3)//[ 'applefruit', 'bananafruit', 'oragngefruit', 'mangofruit' ]

let a = fruits.forEach((celement)=>{
    return celement
})
console.log(a)//undefined

//map
let a1 = fruits.map((celement,index)=>{
    return { celement: celement + "fruit", id: index + 1 }
})
console.log(a1)
// [
//     { celement: 'applefruit', id: 1 },
//     { celement: 'bananafruit', id: 2 },
//     { celement: 'oragngefruit', id: 3 },
//     { celement: 'mangofruit', id: 4 }
//   ]

// chaning method 
let newarr = fruits.map( celem => celem.toLocaleUpperCase()).sort().fill("123"
)
{
   console.log(newarr)//[ 'APPLE', 'BANANA', 'MANGO', 'ORAGNGE' ]
   // sort method is used to sort the array in ascending order.
}

let newarr1 = fruits.forEach( celem => celem.toLocaleUpperCase()).sort().fill("123")
{
    console.log(newarr1)//TypeError: Cannot read properties of undefined (reading 'sort')
}// chaining is not possible in forEach method because it does not return anything. 

let newarr2 = fruits.map((cele)=> {
     return cele == "apple";
})

console.log(newarr2)//[ true, false, false, false ]
// map method is used to create a new array with the results of calling a provided function on every element in the calling array.
fruits.forEach(vsl =>{
    console.log(vsl == "apple")// true false false false
    // forEach method is used to execute a provided function once for each array element.
}) 