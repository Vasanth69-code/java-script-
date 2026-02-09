// 6 methods are available in selecting methods
// 1. getElementById
// 2. getElementsByClassName
// 3. getElementsByTagName
// 4. querySelector
// 5. querySelectorAll
// 6. matches
console.log(document);
console.log(document.body);
console.log(document.head);


let head =document.getElementsByTagName("h1") ;
console.log(head);

let para1  = document.getElementsByClassName("para");
console.log(para1);

let para2 = document.getElementById("para1")
console.log(para2);

let nameattri = document.getElementsByName("input1")
console.log(nameattri);

// let query1 = document.querySelector("h1");
// let query1 = document.querySelector(".para");
let query1 = document.querySelector("#para1");
// let query1 = document.querySelector(".para");
console.log(query1);

// let query2 = document.querySelectorAll("h1");
// let query2 = document.querySelectorAll(".para");
let query2 = document.querySelectorAll("#para1");
console.log(query2.innerHTML);
let newelement = document.createElement("h2")

newelement.innerText =" manipulating phase"
console.log(newelement);
document.body.append( newelement ); 



