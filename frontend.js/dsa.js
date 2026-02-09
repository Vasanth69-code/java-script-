//array
// list 
//objects 
//methods 

//array 
// let arry = list of elements  
let arrr = ["hi","vanakam","hello"]
console.log(arrr);
let arr = ["hi","vanakam","hello"]
console.log(arr[1]);
//len
console.log(arr.length); 
//an array is a ds used to store mutilple values in a single variable
// it can hole various dt or different type items , it can hole homogenous and hetrogenous items 
let arr1 = ["ji",1,true,12.5,null,undefined,{id :1}]
// array constructor 


let newArray = new Array();
newArray[0] = "fisrt";
newArray[1] = "2";
newArray[2] = "3";
newArray[3] = "4";
newArray[4] = "5";

console.log(newArray.length);
console.log(newArray); 


// dense anf sparse array  
let dence = [10,100,1000,1000]
//          1002,1004,1006,1008 
// formula =  baseaddress +(index*size)
console.log(dence);


// sparse arr 
let sarr = [10,100,100,,100,1000,1,,]// hash value or hash structure nu solluvom 

console.log(sarr);//[ 10, 100, 100, <1 empty item>, 100, 1000, 1, <1 empty item> ]
 

// objects  

let user = {
    name: "vasanth ",
    age : 19 ,
    dept: "AIML",
    eat: function(){
        console.log("i like chocolate icecream");
        
    }
}
console.log(user.name,user.age,user.dept);
console.log(user.eat());//i like chocolate icecream
//undefined
user.eat()//i like chocolate icecream
let user1 = {
    name: "vasanth ",
    eat : function(){
        console.log("i like choco ice cream");
        return "i dont like biriyani";
        
    }
} 
console.log(user.eat());

let fun1 = user.eat()  // pakanum
console.log(fun1);

let vehicle = {
    type: "4 wheel",
    "price" : 20000000,
    "sector type" :["1","2","3"]

}
console.log(vehicle.type);
console.log(vehicle.price);
console.log(vehicle["sector type"]);
console.log(vehicle["sector type"][1]);

// shoetest assigned property 

let a = "hi";
let b ='hello'

let obj1 = {
    a,
    b
}
console.log(obj1.a,obj1.b); // dynamic property paakanum 













