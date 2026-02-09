let str = "45";
let num = 100;
console.log(str + num); 
// type 
console.log(typeof(str+num));
/*string 


console.log(str+true)
console.log(str+undefined)
console.log(str+null)
console.log(str+[1,2])
console.log(str+{})*/
// str + anything == anything +str 
// num 
console.log(10+true);
console.log(10+false);
console.log(10+undefined);//nan
console.log(10+null);
console.log(10+[1]);
console.log(10+{});
console.log(typeof(10+''));

// boolean 
console.log(true+true);
console.log(true+undefined);
console.log(true+false);
console.log(true+null);
//implicit conversion
//console.log(10 == '10');
console.log(10 -'abc')//nan
//explicit conversion
console.log(10 + Number("10"));
console.log(Number(false));
console.log(Number(undefined));
console.log(Number(null));
console.log(Number({})); 
// boolean
console.log(Boolean("123"));//true 
console.log(Boolean(""))//false
console.log(Boolean(10))//true

console.log(Boolean(Infinity));//true
console.log(Boolean(-Infinity));//true
console.log(Boolean(NaN));

// string is also a constructor or an methode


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
let password = true 
if (password){
    console.log("welcome");
    
}
//if else if 
/*if(){
}
else if(){
}
else{
}*/
//switch statement
/*switch(expression){
case value : statement ;
   break;
   case value : statement ;
   break;
   default :statement;
   break;


} *///fall throught methode
let day = "friday";
switch (day){
    case "monday" : console.log("monday");
    break;
    case "friday": console.log("friday")
break;}

//nested and ternary statement 
//loops 
for ( let i = 1 ; i <= 10 ; i++){
   if(i==i){
    document.writeln(i);
   }
    
}

//while loop  
//parseInt remove the decimal 
//do while
 for (let i = 1; i<=20; i++){
    if (i==10){
        continue;
        
    }
    console.log(i)
}










