let emp = {
    ename :"siva",
    age : 28,
    salary : 100000,
    intro:function(a,b){
        console.log(a+b+this.salary); // 100000
        console.log(this.ename);// this refers to the object itself or current object
        
    }
}
console.log(emp.intro(10,20)); // 30
console.log(emp.intro(10,20,30)); // 30
console.log(emp.intro(10)); // NaN
console.log(emp.intro()); // NaN
console.log(emp); // { ename: 'siva', age: 28, salary: 100000, intro: [Function: intro] }

let emp1= {
    ename :"siva",
    age : 28,
    salary : 100000,
    intro:(a,b)=>{
        console.log(a+b+this.salary); // 100000
        console.log(this.ename);// this refers to the object itself or current object // it is a global object 
        
    }
}

emp1.intro(20,20);//NaN //undefined 

let p = {
    pname :"vasu",
    plname :"hema"
}
let person = {
    pid : "365370",
    pname:"hi",
    plname:"hello",
    intro :function(a,b){
        console.log(this.pname+ " " + this.plname + (a + b) );
        return a+b;
    }
}


person.intro.call(p,20,10) // call method
person.intro(12,33)  


//apply 
person.intro.apply(p,[10,2000]) // pakanum
let newfun = person.intro.bind(p,10,2000) // pakanum
console.log(newfun());//2010




