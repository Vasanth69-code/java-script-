//external scripting 
let name = "vasanth";
console.log( name )

//name must begin with letter 
let lname = "hi";
let Uname = "Hi";
console.log(lname,Uname); 

// name can also begin with $ and _ 

let $lname = "single";
let _uname = "ji";
//let 0lnmae = "ji"// numerical values are not allowed as first letter
let $name1 = 'ji';
console.log($lname,_uname,$name1);
 
// camal case , pascal case , under case 
let newEmployeeId = 10 ;
let NewEmployeeId = 10;
let new_employee_id = 10 ; 


//var age = 30;// declaration and initization 
var age ;// declaration 
age = 40; // initialization or assigning
var age = 70; //redeclaration 
age = "nine"// re-initialize or re- assign

console.log(age);


//let newage = 120;
let newage ;
newage=150;

//let newage = 30; // re-decleration not possible

newage = "hi";
console.log(newage);

const employeeName = "xyz";
//employeeName = 30;//re declear not possible
console.log(employeeName);
//const employeeName = "abC";// cannot declare block scope variable



//printing statement 

//alert()
//document.write(newage);
//document.writeln(newage); 

//confirm(newage);

//let user=prompt("enter");
//console.log(user);

//let user
//console.error(user);
//console.warn(user); 
//console.clear()

//num 
var num= 102; 
console.log(num) 
//str 
let charr = `njkv`;//backtick
console.log(charr);

//boolean 
let condition = true;
condition = false;

// l=undefiend 
let novalue = undefined;
// null 
/*let empty = null;
console.log(condition,novalue,empty);*/

// array 
// let array = [value1 , value2 , valuen ];
//length 
//console.log(array.lenght);

/* object 
// key value pair 
let vechicle ={
    vehicletype : "4wheels", 
    price : 1000000,
    brand :"lambo" 

}
console.log(vechicle);
console.log(vechicle.brand);

*/

//operators 
/*Arithmatic , logic, comparison, conditional */
// ao 
//console.log(10+20,10*2,2-1,5/2,2%2,2**2);
// increment decrement ++ -- let nu = 10;
/*nu++;
nu--;
++nu , -- nu
console.log(nu )*/



// >= <= == // 
/*logical operator  or || , and && , not ! 
let pws = "1235" 
console.log(pws == "1235"  pws == "5321");*/
// cancat 
let str1 = "hema ";
let str2 = "vasanth"
let output = str1 + str2 
console.log(output);
// templete str 
let temp_str = `hi`



// str interpolation concate with template str 
let newl = `${temp_str}`;
console.log(newl);

//condition statement 
/* if (cond) }
statement }
else {
statement}*/
let age = 25;
if (age == 25){
    console.log("eligiable")
}
else{
    console.log("not eligiable");
    
}