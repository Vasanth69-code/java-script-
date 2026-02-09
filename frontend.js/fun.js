// fun declaration
//function fun_name (){
  //  statements
//}
let person1 ={
    name: "vasanth",
    age :19 
}
function name (){
    console.log("hi",person1.name,person1.age);
    
    
}
name()


function print(uname,uage){
    //if (uage< 40 ){
    console.log(`hi ${uname} your are good ${uage}`);
   // }
}
print("vasanth",19)


//default parameter
function print(uname,uage=12){
    //if (uage< 40 ){
    console.log(`hi ${uname} your are good ${uage}`);
   // }
}
print("vasanth")
print(undefined,12)

//default variable value
let emp = "123872";
let newe = emp || "1558876"; 
console.log(newe);


//return type 
function rect(l,b){
    let con = true;
    if (con){
        return l*b
    }
    else{
        return null
    }
}
console.log(rect(5,5))

//non-return type
function noreturn(){
    console.log("non-return type");
    
}
//noreturn()
let noretuntype = noreturn()
console.log(noretuntype); 


//scope 
//function scope,block scope, variable scope


function outerfun(){
     if (true){
        var fun = "iam a variable";
       
     }
     console.log(fun);
}
outerfun() // var is functional scope 


function blockscope(){
     if (true){
        let let_var = "iam a blockscope variable";
        const let_var1 = "im a const variable";
        console.log(let_var);
        console.log(let_var1);
     }
    // console.log(let_var); // reference error throug pannum
     
     //console.log(let_var1);
    }
blockscope()



// var globaldcopevar = "im accesiable thoughout the global context"
// let blockedscope = "iam let var"
// const blockedscope1 = "iam a const var"
console.log(window.globaldcopevar);
// console.log(window.blockedscope);
// // console.log(window.blockedscope1);


var a =20;
let b = 10;
const c =25;
function access(){
    //var a = 100;
    // let b = 200;
    // const c = 300;
    function inner(){
        var a = 100;
      let b = 200;
      const c = 300;
      console.log(a+b+c)
    }
    inner()
    console.log(a+b+c)
}
access()



