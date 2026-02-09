// for_in and for_of loops
let arr = [1,12,1123,11254,5434,3574,34,3574354,333,547,54864,357,357]
for (let i = 0; i < arr.length ; i++) {
    console.log(arr[i]);
    
}
// string 
let a = "hemavasanth";
for (let i = 0 ; i<a.length ; i ++ ){
    console.log(a[i]);
    
} 
// for of loop 
let arr1 = [10,100,10000,10000,1000000,100000,10000000];
for (let i of arr1){
    console.log(i);
    
}
let str = "hemavasanth"
for (let a of str){
    console.log(a);
    
}

// generator fun 
function* generatorfun(){
    yield 1 
    yield 2 
    yield 3 

}
let i = generatorfun()
for (let val of i){
    console.log(val);
} 

let person = {
    name : "vasanth",
    age : 19 ,
    hobbies : ['art','code','thunguva'],
    familydetails :{
        totalm : 5,
        slibings : ['a','b']
    },
    walk(){
        console.log("i am going to home");
        
    }



}

for(let key in person){
    console.log(person[key]);
}   


//spread operator

let array1 = [1,23,23,6,5,6635,669,65]
let array2 = [1,23,23,6,5,6635,669,65] 
let array3 = [...array1,...array2] 
console.log(array3); // [1,23,23,6,5,6635,669,651,23,23,6,5,6635,669,65] 
array3[0] = "vasanth1"

let j = array1.concat(array2);
console.log(j); // [1,23,23,6,5,6635,669,651,23,23,6,5,6635,669,65]
let aj = array1 ;
console.log(aj); 
aj[0] = "vasanth"
console.log(array1); // [ 'vasanth', 23, 23, 6, 5, 6635, 669, 65 ]
console.log(aj,array3); // [ 'vasanth', 23, 23, 6, 5, 6635, 669, 65 ]

let newarray = [...array1,"hi","welcome"] // shallow copy
console.log(newarray); // [ 'vasanth', 23, 23, 6, 5, 6635, 669, 65, 'hi', 'welcome' ]


let emp = {
   empid:101,
   name: "vasanth",
   age:19
}
let emp2 = {...emp,empsalary:12222222,team:"fullstack developer",empid:707}
console.log(emp2); // { empid: 101, name: 'vasanth', age: 19, empsalary: 12222222, team: 'fullstack developer' } 

//rest operator or rest parameter it should always be at last position in the function or last parameter 


function restparams(arr){ 
    console.log(arr);
}
1
restparams(1,2,3,4,5,6,7,8,9) //  1 

function restparams(...arr1){ 
    console.log(arr1);
}
restparams(1,2,3,4,5,6,7,8,9) // 1 2 3 4 5 6 7 8 9




