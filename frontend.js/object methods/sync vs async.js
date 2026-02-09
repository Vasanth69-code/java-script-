// synchronous 
// order does not change 

// asynchronous
// order may change 

// sync 
// 1 2 3 4 5 6 7 8 9 10
function f1(){
    console.log(1);

}
function f2(){
    console.log(2);
}
function f3(){
    console.log(3);
}
f1();
setTimeout(f2,2000)// browes oda function call or web api call// async method

f3(); 
//event loop --> 
// micro tast queue --> first priorty 
//promise
// macrotask queue --> second priorty
//settimeout
//setinterval  

//promise 
//three state 
// resolve // reject // pending 

let newpromise=new Promise(7)