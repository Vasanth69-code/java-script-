//object.create 
//object.assign
//object.entries
//object.keys
//object.values
//object.freeze
//object.seal
//object.preventExtensions
//object.is
//object.isExtensible
//object.isSealed
//object.isFrozen
//object.getOwnPropertyDescriptor
//object.getOwnPropertyNames
//object.getOwnPropertySymbols
//object.defineProperty
//object.defineProperties

//object.hasOwnProperty

//object.isPrototypeOf
//object.propertyIsEnumerable
//object.toString
//object.toLocaleString 


let person = {
    name:"john",
    age:30
}
console.log(person); 


//object.create 
let newobj = Object.create(person);
 // creates a new object with person as its prototype
newobj.location = "tamilnadu"
console.log(newobj); // {}
// console.log(newobj.name); // john 
// console.log(newobj.age); // 30
// console.log(newobj.__proto__); // { name: 'john', age: 30 }
// console.log(newobj.__proto__.name); // john
// console.log(newobj.__proto__.age); // 30
// console.log(newobj.__proto__.__proto__); // {}

console.log(Object.getPrototypeOf(newobj)); // { name: 'john', age: 30 } 

// assign
let pr1 = {
    id:"hlkhh",
    name:"hi",
    age:12
}
Object.assign(pr1,{role:"admin",salary:11000000});
console.log(pr1);
 // adds a new property to the object 

 //object.entries 
 let emp = {
    name:"siva",
    age:28,
    erole : "developer"
 }
 let empEntries = Object.entries(emp);
 console.log(empEntries); // [ [ 'name', 'siva' ], [ 'age', 28 ], [ 'erole', 'developer' ] ]
 empEntries.push(["salary", 100000]);
 console.log(empEntries); // [ [ 'name', 'siva' ], [ 'age', 28 ], [ 'erole', 'developer' ], [ 'salary', 100000 ] ]

 //fromentries 
 let normal = Object.fromEntries(empEntries);
console.log(normal); // { name: 'siva', age: 28, erole: 'developer' } 

console.log(normal.salary); // undefined
console.log(normal["salary"]); // undefined


//keys 
let onlykey = Object.keys(emp);
console.log(onlykey); // [ 'name', 'age', 'erole' ] 

//values 
let onlyvalue = Object.values(emp);
console.log(onlyvalue); // [ 'siva', 28, 'developer' ] 


//freeze 
// it makes the object immutable
// it prevents adding new properties to the object
// it prevents deleting properties from the object
// it prevents modifying properties of the object
// it prevents changing the prototype of the object
let newobj1 = {
    name:"vasu"
}
Object.freeze(newobj1); // makes the object immutable
newobj1.name = "kumar"; // TypeError: Cannot assign to read only property 'name' of object '#<Object>'
// newobj1.age = 30; // TypeError: Cannot add property age, object is not extensible
console.log(newobj1); // { name: 'vasu' } 

// object.isfrozen 
console.log(Object.isFrozen(newobj1)); // true 
console.log(Object.isFrozen(newobj)); // false 





