// named fun , anonymous fun , arrow fun

function add(){
    console.log("named function");

}

add(); 

// anonymous fun 
let ananfun = function (){
    console.log("anonymous fun");
}
ananfun();
//arrow function 
let fatarrow = (a,b) =>{
    console.log("arro, w function " + a+b);
     
}
fatarrow(20,10)

let fn = "brendan";
let returnfun = fname => fname // return functiion 
   

let hi = returnfun(fn);
console.log(hi);


//higher order fun 
function  fun1(){
    console.log("higher order fun");
}

function fun2(){
      console.log("im a call back fun")
}fun1(fun2());

// example 
function funtion1(callback,a,b){
    console.log(a+b);
    callback(100,200);
}
function add(num1 , num2){
    console.log(num1 + num2);

}funtion1(add,5,6); 

