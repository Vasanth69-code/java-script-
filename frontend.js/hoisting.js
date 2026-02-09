// var hoisting 

var a = 5;
console.log(a)
// declared in after the calling the variable 
console.log(A);
var A = "5";



// //let hoisting
// console.log(b);
// //ReferenceError: Cannot access 'b' before initialization
// let b = 20;


//const
//ReferenceError: Cannot access 'v' before initialization
// console.log(v);
// const  v = 0;


// functional declaration 
fun();
function fun(){
    console.log("im in")
}
// anonymous fun 
let sample1 = function(){
    console.log("im in anonamous")
}
sample1();

// uncurring  one fun consists of multiple parameter 
function add(a,b,c){
    console.log(a+b+c);
}
add(1,2,3)

// curring
function add(a){
    return function(b){
        return function(c){
            console.log(a+b+c)
        }

    }
}
add(10)(2)(3) // chaining function  another way 
let curry1 = add(100);
let curry2 = curry1(200);
let curry3 = curry2(300);
console.log(curry1)
console.log(curry2)
console.log(curry3);

// self invoke fun 
(function(){
    console.log("self invoke fun")
})()


// closure  
function outerfun(){
    function innerfun(){
        console.log("inner fun");
    }
    return innerfun;
}

let innerfun = outerfun();
innerfun();

//closure 
function outerfun1(){
    let a = 10;
    function innerfun1(){
        console.log(a);
    }
    return innerfun1;
}
let innerfun1 = outerfun1();    
innerfun1(); //10 

//generator function syntax
// function* name(){
//     yeild value ;
//     yeild value;
// }
// name();

function *generator(){
    yield 1;
    yield 2;
    yield 3;
    return 4;

} 
let gen = generator();
console.log(gen.next());
console.log("first yield");
console.log(gen.next());
console.log("second yield");
console.log(gen.next());
console.log("third yield");
console.log(gen.next());
// console.log(gen.next());

function* url(){
    yield "https:"
    yield "//www."
    yield "google.com"


}
let url1 = url();
console.log(url1.next().value + url1.next().value + url1.next().value);
