//stack memory 
//to store primitive values
//call by value

let x = 10 ;
let y = x;
x = 20;
console.log(x,y); 

// obj - shallow & call by reference

let obj = {
    name : "vasu", // values are stored in heap memory

}
let obj1 = obj 
obj1.name = "vasanth"

console.log(obj,obj1); 

//deep copy
let s = 10;
let a = s;
a = 20;
console.log(s,a); 

let object  = {
    name1 : "hi",
    role:"word"
}

let object1 = { ...object}
object1.name1 = "hello"
console.log(object,object1); 

//shallow copy 
let person = {
    name:"john",
    role:"youtuber",
    hobbies : {
        art :"drawing",
        playing :"tennis"
        }
}
let person2 = {...person,hobbies:{...person.hobbies}}
person.role = "developer"

person.hobbies.art = "painting"

console.log(person,person2);  

///deep copy
let per = JSON.stringify(person)//Converts a JavaScript value to a JavaScript Object Notation (JSON) string.
let newobj = JSON.parse(per)//Converts a JavaScript Object Notation (JSON) string into an object.
console.log(per);
console.log(newobj); 


//array 
let arr = [1,2,3,[5,6,7]];
let arr1 = [...arr];
// arr[0] = 10; 
// arr[3][0] = "100"; 
//deep copy

let newarr = JSON.parse(JSON.stringify(arr))
arr[0] = 10; 
arr[3][0] = "100"; 
// shallow copy
console.log(arr,arr1);
console.log(newarr);

//example
let obj1 = {
    name:"vasu",
    role:"developer"
}
let obj2 = {...obj}
obj1.role = "tester"
console.log(obj1,obj2);



















