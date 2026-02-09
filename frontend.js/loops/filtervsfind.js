let emp = [
    {employee : "vasanth", salary:11111111},
    {employee : "suresh", salary:22222222},
    {employee : "ramesh", salary:33333333},
    {employee : "mahesh", salary:44444444},
]
let filterdata = emp.filter(val => val.salary > 20000000).fill("123"
)
console.log(filterdata)//[ { employee: 'suresh', salary: 22222222 }, { employee: 'ramesh', salary: 33333333 }, { employee: 'mahesh', salary: 44444444 } ]



// find
let finddata = emp.find((val)=>{
    return val.salary > 20000000
})
console.log(finddata)//{ employee: 'suresh', salary: 22222222 }
// find method returns the value of the first element in the provided array that satisfies the provided testing function. If no values satisfy the testing function, undefined is returned.

//example 2
let emp1 = [
    {employee : "vasanth", salary:11111111},
    {employee : "suresh", salary:22222222},
    {employee : "ramesh", salary:33333333},
    {employee : "mahesh", salary:44444444},
]       
let finddata1 = emp1.find((val)=>{// it can hold three pararmeter 
    return val.salary > 20000000
})
console.log(finddata1)//{ employee: 'suresh', salary: 22222222 }

// sort () vs some() vs every ()
let arr = [10,20,50,60,500]
arr.sort();
console.log(arr);//[ 10, 20, 50, 500, 60 ] by ascii value 

// sort()  it can hold two parameter
let arr1 = [10,20,30,58,285,78]
let newarr = arr.sort((a,b)=>{
    return a-b;
    
    // a-b => positive = swapping
    // a-b => negative = no swapping
    // b-a => positive  = swapping
    // b-a => negative = no swapping
    
    
    
    
    
    
})
console.log(newarr);

let newarray = [10,20,0,true,"100"]
let desecending = newarray.sort((a,b)=>{
    return b-a
})
console.log(desecending);//[ '100', 20, 10, true, 0 ]

//some() & every() 
let arr3 = [1,2,3,4,6]
let value = arr3.some((ele,ind,arr)=>{
    return ele %2 ==  0;

}) // any one condition is satsified return true

console.log(value);//true 

// every 
let value1 = arr3.every((ele,ind,arr)=>{
    return ele %2 ==  0;

}) 
console.log(value1); // false

//reduce method 
let array1 = [1,2,3,4,5,6,7]
let totalvalue = 0; 
for (let i = 0; i < array1.lenght; i++){
    totalvalue = totalvalue + array1[i]

}
console.log(totalvalue);

// in reduce method 

let totalval = array1.reduce((accumator , celement , index ,array )=>{
     return accumator + celement   
},0) //start value 

// 1st => acc + celement => 0 + 1 = 1 
// 2st => acc + celement => 1+ 2 = 3 
// 3st => acc + celement => 2 + 3 = 5 
// 4st => acc + celement => 3 + 4 = 7 
console.log(totalval);

let employees = [
    {ename : "xyz",salary : 1000},
    {eage : "19",salary : 10000},
    {dept : "aiml",salary : 100000},
    {ename : "abc",salary : 1000000},
    {ename : "lkj",salary : 200000},
    {ename : "asd",salary : 3000000},

]
let calculate = employees.reduce((acc,celem)=>{return acc + celem.salary

},0) 
console.log(calculate);//4311000


















